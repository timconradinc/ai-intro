const find = selector => document.querySelector(selector)
const form = find('form')
const pages = [...form.querySelectorAll('section')]
const project = find('#project')
const goal = find('#goal')
const notes = find('#notes')
const error = find('#error')
const dialog = find('dialog[aria-labelledby="about"]')
let step = 0
let template
let files, folder

find('#help').onclick = () => dialog.showModal()
find('#close').onclick = () => dialog.close()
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

function updateBackground() {
  const enabled = find('#include').checked
  find('#background').hidden = !enabled
  find('#savedNote').hidden = enabled || ![...pages[1].querySelectorAll('textarea')].some(input => input.value.trim())
}
find('#include').onchange = updateBackground

function buildPrompt() {
  const parts = [goal.value.trim()]
  if (find('#include').checked) {
    for (const key of ['notes', 'decisions', 'tasks', 'sources', 'historyNotes']) {
      const input = find('#' + key)
      if (input.value.trim()) parts.push(input.labels[0].textContent + '\n' + input.value.trim())
    }
  }
  parts.push([
    'HOW TO HELP ME',
    form.elements.detail.value,
    'Start with a concise answer. If something essential is unclear, ask one focused question and explain why it matters. Let me set the pace.',
    'Check your answer. Distinguish facts from assumptions, challenge faulty premises respectfully and flag uncertainty. For research, link to reliable sources you actually checked and say when you cannot verify a claim. Never invent references.',
    'Ask before taking action on my behalf. If useful, offer one next step.'
  ].join('\n'))
  parts.push([
    'PRIVACY AND MEMORY',
    form.elements.privacy.value,
    'Use only this conversation and information I approve. Never infer personal traits from my question. Start with a privacy report explaining what you use, where it is saved or shared, who can access it and how long it is retained. Report memory, history, sharing and retention separately. Say “Cannot verify” for unknown settings.',
    'Keep later updates brief. Before saving or sharing private information, explain the purpose, recipients, duration and removal options, then wait for my permission.'
  ].join('\n'))
  return parts.join('\n\n')
}

find('#editGuidance').onclick = () => {
  const editor = find('#promptText')
  const start = editor.value.lastIndexOf('\n\nHOW TO HELP ME\n')
  editor.focus()
  if (start < 0) {
    find('#promptStatus').textContent = 'The heading was edited. You can edit the instructions directly in the prompt.'
    return
  }
  const pos = start + '\n\nHOW TO HELP ME\n'.length
  editor.setSelectionRange(pos, pos)
  editor.scrollTop = Math.max(0, editor.scrollTop - 45)
}

find('#copyPrompt').onclick = async () => {
  const message = find('#promptText')
  try {
    await navigator.clipboard.writeText(message.value)
    find('#promptStatus').textContent = 'Copied. Paste it into your preferred chat.'
  } catch {
    message.select()
    find('#promptStatus').textContent = 'Use your device’s Copy command on the selected text.'
  }
}

find('#workingFiles').ontoggle = async () => {
    if (!find('#workingFiles').open) return
    const status = find('#zipStatus')
    status.textContent = 'Preparing project files…'
    try {
      template ??= await loadScaffold()
    } catch {
      status.textContent = 'Could not load the files. Reopen this section to retry.'
      return
    }
    if (step !== 3 || !find('#workingFiles').open) return
    status.textContent = ''
    const intent = '# Intent: ' + goal.value.trim().replace(/\s+/g, ' ')
    const extra = notes.value.trim()
    const name = project.value.trim() || 'My project'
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
      '.ai/STATUS.md': '# Project status\n\n## Project context\n\nThese notes came from the project setup. Verify claims before reporting them as completed work.\n',
      '.ai/SESSION.md': '# Current discussion\n\n## Topic\n\n## Confirmed decisions\n\n## Proposals\n\n## Open questions\n\n## Next step\n',
      'README.md': [
        '# ' + name, '',
        'Only two files need your input. Tell your AI to read this README to get started.', '',
        '## For any AI', '',
        '1. Read [INTENT.md](INTENT.md) first. Follow [AGENTS.md](AGENTS.md), including its privacy report. Skip AI-IGNORE sections and their subsections.',
        '2. Check [TODO.md](TODO.md) and relevant project files. Use [.ai/STATUS.md](.ai/STATUS.md) for context. Check reported progress against evidence. Read [.ai/SESSION.md](.ai/SESSION.md) only with permission for this session and tool.',
        '3. Explain the goal, current state, gaps and what to preserve in plain language. Separate facts from assumptions. If a file is unavailable, say so.',
        '4. Recommend one next step. Analysis alone does not authorize changes. Keep approved context in .ai/ and leave the goal and new tasks to the human.', '',
        '## AI-IGNORE', '', '### What you edit', '',
        '- [INTENT.md](INTENT.md) — update your goal or add details.',
        '- [TODO.md](TODO.md) — jot down ideas under NEW. Discuss them before starting work.', '',
        'To start a conversation, give your AI access to the project and paste this request:', '',
        '> ' + find('blockquote').textContent, '',
        'You can leave the other files alone. The .ai folder is part of the project and is shared when you push it.', '',
        '<details>', '<summary>Optional Git setup</summary>', '',
        'From the parent of the freshly extracted project folder, run in a POSIX shell:',
        '', '```sh', git, '```', '', '### Optional GitHub upload', '',
        'Review the files first. From the project folder, use the signed-in GitHub CLI to create a private repository and push the commit.',
        '', '```sh', remote, '```', '', '</details>', ''
      ].join('\n')
    }
    for (const [id, title] of [['decisions','Agreed decisions'], ['sources','Research and references'], ['historyNotes','Reported progress']]) {
      const value = find('#' + id).value.trim()
      if (value) files['.ai/STATUS.md'] += '\n## ' + title + '\n\n' + value + '\n'
    }
    files['.ai/STATUS.md'] += '\n## Verified work\n'
    const tasks = find('#tasks').value.trim()
    if (tasks) files['TODO.md'] = files['TODO.md'].replace('\n## NEW\n', () => '\n## NEW\n\n' + tasks + '\n')
    find('#archive').textContent = folder + '.zip'
    find('#manifest').textContent = Object.keys(files).sort().join('\n')
    find('#git').textContent = git
    find('#remote').textContent = remote
    find('#intent').textContent = files['INTENT.md']
    find('#tasksPreview').textContent = files['TODO.md']
    find('#zipContent').hidden = false
}
find('#zipButton').onclick = () => download(folder + '.zip', zip(files, folder))

// Browser history holds only a step number, never the question or draft.
let generatedPrompt = ''
history.replaceState({wizardStep: 0}, '')
window.addEventListener('popstate', event => {
  const index = event.state?.wizardStep
  if (!Number.isInteger(index) || !pages[index]) return
  if (index > 0 && !goal.value.trim()) {
    show(0)
    return
  }
  show(index)
})

function advance() {
  history.pushState({wizardStep: step + 1}, '')
  show(step + 1)
}

function show(index) {
  error.textContent = ''
  if (index === 1) updateBackground()
  if (index === 3) {
    const name = project.value.trim() || 'My project'
    // Interpolate only a restricted filename into shell commands and ZIP paths.
    folder = name.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my-project'
    if (/^(con|prn|aux|nul|com\d|lpt\d)$/.test(folder)) folder += '-project'
    const built = buildPrompt()
    if (built !== generatedPrompt) {
      find('#promptText').value = built
      generatedPrompt = built
    }
    find('#promptStatus').textContent = ''
    find('#projectOptions').open = false
    find('#workingFiles').open = false
    find('#zipContent').hidden = true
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
  find('#next').hidden = step === 3
  find('#next').textContent = step === 2 ? 'Build my prompt →' : 'Continue →'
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

find('#back').onclick = () => history.back()
find('#skip').onclick = () => {
  if (step === 1) find('#include').checked = false
  if (step === 2) {
    form.elements.detail[0].checked = true
    form.elements.privacy[0].checked = true
  }
  advance()
}
form.onsubmit = event => {
  event.preventDefault()
  if (!goal.value.trim()) {
    goal.setCustomValidity('Enter a question or idea to get started.')
    goal.reportValidity()
    return
  }
  if (step < 3) advance()
}

function download(filename, blob) {
  const link = document.createElement('a')
  link.download = filename
  link.href = URL.createObjectURL(blob)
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
