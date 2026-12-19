const find = selector => document.querySelector(selector)
const form = find('form')
const pages = [...form.querySelectorAll('section')]
const project = find('#project')
const goal = find('#goal')
const notes = find('#notes')
const error = find('#error')
const dialog = find('dialog')
let step = 0
let template
let files, folder

find('#help').onclick = () => dialog.showModal()
find('#close').onclick = () => dialog.close()
find('#example').onclick = event => {
  const sample = find('#sample')
  sample.hidden = !sample.hidden
  event.target.textContent = sample.hidden ? 'Show an example' : 'Hide example'
}
goal.oninput = () => goal.setCustomValidity('')
project.oninput = () => project.setCustomValidity('')
for (const [button, source] of [['#copy','blockquote'], ['#copyGit','#git'], ['#copyRemote','#remote']]) {
  const control = find(button)
  const label = control.textContent
  control.onclick = async () => {
    try {
      await navigator.clipboard.writeText(find(source).textContent)
      control.textContent = 'Copied!'
      setTimeout(() => control.textContent = label, 1500)
    } catch {
      error.textContent = 'Select the text above and copy it manually.'
    }
  }
}

async function show(index) {
  error.textContent = ''
  if (index === 3) {
    try {
      template ??= await loadScaffold()
    } catch {
      error.textContent = 'Could not load the complete scaffold. Check your connection and try again.'
      return
    }
    if (step !== 2) return
    const intent = '# Intent: ' + goal.value.trim().replace(/\s+/g, ' ')
    const extra = notes.value.trim()
    const name = project.value.trim()
    // Interpolate only a restricted filename into shell commands and ZIP paths.
    folder = name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-project'
    if (/^(con|prn|aux|nul|com\d|lpt\d)$/.test(folder)) folder += '-project'
    const git = [
      'cd ' + folder + ' &&',
      'git init -b main &&',
      'git add . &&',
      'git commit -m "Start project"'
    ].join('\n')
    const remote = 'gh repo create ' + folder + ' --private --source=. --remote=origin --push'
    files = {
      ...template,
      'INTENT.md': intent + '\n\n## Project\n\n' + name + '\n' + (extra ? '\n## Notes\n\n' + extra + '\n' : ''),
      'AGENTS.md': template['AGENTS.md'].trimEnd() + '\n\n## Response preferences\n\n' + form.elements.detail.value + '\n\n## Project privacy preference\n\n' + form.elements.privacy.value + '\n',
      '.ai/STATUS.md': '# Project status\n\n## Current stage\n\nPlanning\n\n## Log\n',
      '.ai/SESSION.md': '# Current discussion\n\n## Topic\n\n## Confirmed decisions\n\n## Proposals\n\n## Open questions\n\n## Next step\n',
      'README.md': [
        '# ' + name, '', intent.slice('# Intent: '.length), '',
        '## AI-IGNORE', '', '### Start here', '',
        'Give your AI access to [AGENTS.md](AGENTS.md) and [INTENT.md](INTENT.md), then send this message:',
        '', '> ' + find('blockquote').textContent, '', '### What you edit', '',
        '- [INTENT.md](INTENT.md) — update your goal or add details.',
        '- [TODO.md](TODO.md) — jot down ideas under NEW. Discuss them before starting work.', '',
        'You can leave the other files alone. The .ai folder is part of the project and is shared when you push it.', '',
        '<details>', '<summary>Optional Git setup</summary>', '',
        'From the parent of the freshly extracted project folder, run in a POSIX shell:',
        '', '```sh', git, '```', '', '### Optional GitHub upload', '',
        'Review the files first. From the project folder, use the signed-in GitHub CLI to create a private repository and push the commit.',
        '', '```sh', remote, '```', '', '</details>', ''
      ].join('\n')
    }
    find('#archive').textContent = folder + '.zip'
    find('#manifest').textContent = Object.keys(files).sort().join('\n')
    find('#git').textContent = git
    find('#remote').textContent = remote
    find('#intent').textContent = files['INTENT.md']
    find('#rules').textContent = files['AGENTS.md']
  }
  step = index
  pages.forEach((page, i) => page.hidden = i !== step)
  document.querySelectorAll('aside li').forEach((item, i) => {
    item.classList.toggle('done', i < step)
    if (step === i) item.setAttribute('aria-current','step')
    else item.removeAttribute('aria-current')
  })
  find('#back').hidden = step === 0
  find('#skip').hidden = step !== 1 && step !== 2
  find('#next').textContent = step === 3 ? 'Download ZIP ↓' : 'Continue →'
  find('#progress').textContent = 'Step ' + (step + 1) + ' of 4'
  pages[step].querySelector('h1').focus()
}

async function loadScaffold() {
  const paths = ['AGENTS.md', 'AI-LOCK.md', 'CLAUDE.md', 'TODO.md']
  const entries = await Promise.all(paths.map(async path => {
    const response = await fetch('./' + path, {cache: 'no-cache'})
    if (!response.ok) throw new Error(path)
    const text = await response.text()
    if (!text.trim() || /^\s*<(?:!doctype|html)/i.test(text)) throw new Error(path)
    return [path, text]
  }))
  const scaffold = Object.fromEntries(entries)
  // Resolve links from their locations in the downloaded project.
  scaffold['AGENTS.md'] = scaffold['AGENTS.md']
    .replace(/^Ignore the Start section .*?(?=Read `INTENT\.md` first)/m, '')
    .replace('[STEPS.md](STEPS.md)', '`STEPS.md`')
    .replace(/\b(SESSION|STATUS|AI-LOCK)\.md/g, '.ai/$&')
  scaffold['.ai/AI-LOCK.md'] = scaffold['AI-LOCK.md']
    .replaceAll('Read AI-LOCK.md', 'Read .ai/AI-LOCK.md')
    .replaceAll('](AGENTS.md#', '](../AGENTS.md#')
  delete scaffold['AI-LOCK.md']
  // Never distribute maintenance tasks with a fresh project.
  scaffold['TODO.md'] = scaffold['TODO.md'].split('\n## NEW\n')[0] + '\n## NEW\n\n## ACTIVE\n\n## DONE\n'
  return scaffold
}

find('#back').onclick = () => show(step - 1)
find('#skip').onclick = () => {
  if (step === 1) notes.value = ''
  if (step === 2) {
    form.elements.detail[0].checked = true
    form.elements.privacy[0].checked = true
  }
  show(step + 1)
}
form.onsubmit = event => {
  event.preventDefault()
  if (!project.value.trim()) {
    project.setCustomValidity('Enter a project name.')
    project.reportValidity()
    return
  }
  if (!goal.value.trim()) {
    goal.setCustomValidity('Write a short goal to get started.')
    goal.reportValidity()
    return
  }
  if (step < 3) return show(step + 1)
  const link = document.createElement('a')
  link.download = folder + '.zip'
  link.href = URL.createObjectURL(zip(files, folder))
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}

// Store the project files without compression. ZIP headers use little-endian fields.
function zip(entries, folder) {
  const encode = text => new TextEncoder().encode(text)
  const word = n => [n & 255, n >>> 8 & 255]
  const long = n => [...word(n), ...word(n >>> 16)]
  const records = [], directory = []
  let offset = 0
  for (const [name, text] of Object.entries(entries)) {
    const data = encode(text)
    const filename = encode(folder + '/' + name)
    let crc = -1
    for (const byte of data) {
      crc ^= byte
      for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0)
    }
    const fields = [...word(20), ...word(0), ...word(0), ...word(0), ...word(33),
      ...long(~crc), ...long(data.length), ...long(data.length), ...word(filename.length), ...word(0)]
    const header = Uint8Array.of(...long(0x04034b50), ...fields, ...filename)
    records.push(header, data)
    directory.push(...long(0x02014b50), ...word(20), ...fields, ...Array(10).fill(0), ...long(offset), ...filename)
    offset += header.length + data.length
  }
  const count = Object.keys(entries).length
  const end = Uint8Array.of(...long(0x06054b50), ...long(0), ...word(count), ...word(count),
    ...long(directory.length), ...long(offset), ...word(0))
  return new Blob([...records, new Uint8Array(directory), end], {type:'application/zip'})
}
