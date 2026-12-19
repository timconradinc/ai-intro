// Portable files contain plain text only. Always use this wizard's own AI rules.
const labels = {
  project: 'Project name', goal: 'Goal', notes: 'Project details',
  decisions: 'Agreed decisions', tasks: 'Open questions and tasks',
  sources: 'Research and references', historyNotes: 'Progress so far'
}
const garden = {
  project: 'Maple Street Community Garden',
  goal: 'Create a community garden where neighbors grow food, learn gardening skills and spend time together.',
  notes: 'Twelve households are interested. We have a proposed budget of $2,500 and want accessible raised beds. We hope to open in spring.',
  decisions: 'Include a children’s gardening area and reserve space for composting.',
  tasks: 'Who owns the vacant lot?\nIs water available?\nHow will we divide maintenance?',
  sources: 'Look for local land records and accessible garden layout guides.',
  historyNotes: 'Neighbors met to discuss a possible site. Permission to use the lot is still pending.'
}
const transfer = find('#transfer')
const fields = find('#fields')
const kinds = {save:'Save my project', handoff:'Share a project in progress', template:'Create a reusable template'}
const templateKeys = ['goal', 'notes', 'tasks', 'sources']
const field = key => document.getElementById(key)
const allKeys = Object.keys(labels)

function preview(kind, data, importing = false) {
  const reusable = kind === 'template'
  const example = kind === 'example'
  const keys = reusable ? templateKeys : allKeys
  const heading = example ? 'Fictional garden example' : kinds[kind]
  find('#transferTitle').textContent = importing && !example ? 'Review before opening' : heading
  find('#transferError').textContent = ''
  const message = find('#explain')
  if (importing) {
    message.textContent = (reusable ? 'You can give this template a new name after opening. ' : '') +
      'Review the text and remove anything you don’t trust. Opening replaces your current answers and resets AI preferences.'
  } else if (reusable) {
    message.textContent = 'Make the goal general. Add only reusable details. Names, decisions and progress fields are excluded. Check the remaining text for identifying details.'
  } else {
    message.textContent = 'Review and edit this copy. Uncheck anything to omit it. Your original answers will stay the same.'
  }
  fields.replaceChildren()
  const controls = new Map()
  for (const key of keys) {
    const label = document.createElement('label')
    const box = document.createElement('input')
    const text = document.createElement('textarea')
    const required = key === 'goal' || key === 'project'
    box.type = 'checkbox'
    box.checked = required || importing || kind === 'save' || (!reusable && !!data[key])
    if (!required) label.append(box)
    label.append(labels[key])
    text.value = data[key] || (key === 'project' ? 'My project' : '')
    text.maxLength = field(key).maxLength
    text.rows = key === 'project' ? 1 : 3
    text.setAttribute('aria-label', labels[key])
    text.hidden = !box.checked
    box.onchange = () => { text.hidden = !box.checked }
    fields.append(label, text)
    controls.set(key, {box, text})
  }
  const accept = find('#confirmTransfer')
  accept.textContent = importing ? 'Use these answers' : 'Download ' + (kind === 'save' ? 'project' : kind)
  accept.onclick = () => {
    const answers = {}
    for (const [key, {box, text}] of controls) {
      if (!box.checked) continue
      const value = text.value.trim()
      if (key === 'project' && (!value || /[\r\n]/.test(value)) || key === 'goal' && !value) {
        find('#transferError').textContent = 'Enter a goal and, if shown, a single-line name.'
        text.focus()
        return
      }
      if (value) answers[key] = value
    }
    if (importing) {
      form.reset()
      for (const key of allKeys) field(key).value = answers[key] || ''
      goal.setCustomValidity('')
      project.setCustomValidity('')
      error.textContent = ''
      find('#record').open = allKeys.slice(3).some(key => answers[key])
      find('#loaded').textContent = reusable ? 'Template opened. Edit the question to make it your own.' :
        (example ? 'Fictional example loaded. ' : 'Project opened. ') + 'Continue to review the details and next steps.'
    } else {
      const json = JSON.stringify({format:'ai-scaffold/1', kind, answers}, null, 2)
      const title = kind === 'save' ? folder : 'ai-scaffold'
      download(title + '-' + kind + '.json', new Blob([json], {type:'application/json'}))
    }
    transfer.close()
    if (importing) {
      find('#naming').open = !reusable
      goal.focus()
    }
  }
  transfer.showModal()
  transfer.scrollTop = 0
}

find('#cancelTransfer').onclick = () => transfer.close()
find('#example').onclick = () => preview('example', garden, true)
for (const [id, kind] of [['save','save'],['handoff','handoff'],['reuse','template']]) {
  field(id).onclick = () => preview(kind, Object.fromEntries(allKeys.map(key => [key, field(key).value])))
}
find('#openProject').onclick = () => find('#file').click()
find('#file').onchange = async event => {
  const file = event.target.files[0]
  if (!file) return
  event.target.value = ''
  try {
    if (file.size > 500000) throw new Error()
    const {format, kind, answers} = JSON.parse(await file.text())
    if (format !== 'ai-scaffold/1' || typeof kind !== 'string' || !Object.hasOwn(kinds, kind) ||
        !answers || typeof answers !== 'object' || Array.isArray(answers)) throw new Error()
    const allowed = kind === 'template' ? templateKeys : allKeys
    for (const [key, value] of Object.entries(answers)) {
      if (!allowed.includes(key) || typeof value !== 'string' || value.length > field(key).maxLength) throw new Error()
    }
    if (!answers.goal?.trim() || (kind !== 'template' && !answers.project?.trim())) throw new Error()
    if (step === 0) preview(kind, answers, true)
  } catch {
    error.textContent = 'Choose a project, handoff or template JSON file saved by AI Scaffold. Your current answers are unchanged.'
  }
}
