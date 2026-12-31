import { useState } from 'react'

const eventList = [
  { name: 'onClick', description: 'Fires when you click the button.', demo: 'click' },
  { name: 'onDoubleClick', description: 'Fires when you double-click the button.', demo: 'doubleClick' },
  { name: 'onMouseEnter', description: 'Fires when the pointer enters the button.', demo: 'mouseEnter' },
  { name: 'onMouseLeave', description: 'Fires when the pointer leaves the button.', demo: 'mouseLeave' },
  { name: 'onMouseDown', description: 'Fires when a mouse button is pressed.', demo: 'mouseDown' },
  { name: 'onMouseUp', description: 'Fires when a mouse button is released.', demo: 'mouseUp' },
  { name: 'onMouseMove', description: 'Fires as the pointer moves over the area.', demo: 'mouseMove' },
  { name: 'onContextMenu', description: 'Fires when you right-click the button.', demo: 'contextMenu' },
  { name: 'onKeyDown', description: 'Fires when you press a key while focused.', demo: 'keyDown' },
  { name: 'onKeyUp', description: 'Fires when you release a key while focused.', demo: 'keyUp' },
  { name: 'onFocus', description: 'Fires when the input receives focus.', demo: 'focus' },
  { name: 'onBlur', description: 'Fires when the input loses focus.', demo: 'blur' },
  { name: 'onChange', description: 'Fires when you change the input value.', demo: 'change' },
  { name: 'onInput', description: 'Fires as you type into the input.', demo: 'input' },
  { name: 'onSubmit', description: 'Fires when you submit the form.', demo: 'submit' },
  { name: 'onCopy', description: 'Select and copy the text in the field.', demo: 'copy' },
  { name: 'onCut', description: 'Select and cut the text in the field.', demo: 'cut' },
  { name: 'onPaste', description: 'Paste text into the field.', demo: 'paste' },
  { name: 'onDragStart', description: 'Drag the item into the drop area.', demo: 'drag' },
  { name: 'onDrop', description: 'Drop the draggable item in the area.', demo: 'drop' },
  { name: 'onPointerDown', description: 'Press the button with a mouse, pen, or touch.', demo: 'pointerDown' },
  { name: 'onPointerUp', description: 'Release the mouse, pen, or touch.', demo: 'pointerUp' },
  { name: 'onTouchStart', description: 'Touch the button on a touch screen.', demo: 'touchStart' },
  { name: 'onTouchEnd', description: 'Lift your finger from the button.', demo: 'touchEnd' },
  { name: 'onWheel', description: 'Scroll the wheel over the area.', demo: 'wheel' },
  { name: 'onScroll', description: 'Scroll inside the small scroll area.', demo: 'scroll' },
]

const buttonClass =
  'rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600'

function EventCard({ event }) {
  const [message, setMessage] = useState('Try the interaction')
  const [inputValue, setInputValue] = useState('')

  const showEvent = (eventName, detail = '') => {
    setMessage(`${eventName}${detail ? `: ${detail}` : ''}`)
  }

  function renderDemo() {
    switch (event.demo) {
      case 'click':
        return <button className={buttonClass} onClick={() => showEvent('Clicked')}>Click me</button>
      case 'doubleClick':
        return <button className={buttonClass} onDoubleClick={() => showEvent('Double-clicked')}>Double-click me</button>
      case 'mouseEnter':
        return <button className={buttonClass} onMouseEnter={() => showEvent('Pointer entered')}>Hover over me</button>
      case 'mouseLeave':
        return <button className={buttonClass} onMouseLeave={() => showEvent('Pointer left')}>Move pointer away</button>
      case 'mouseDown':
        return <button className={buttonClass} onMouseDown={() => showEvent('Mouse button pressed')}>Press and hold</button>
      case 'mouseUp':
        return <button className={buttonClass} onMouseUp={() => showEvent('Mouse button released')}>Press and release</button>
      case 'mouseMove':
        return <div className="grid h-12 w-full place-items-center rounded-lg border border-dashed border-slate-300 text-sm text-slate-600" onMouseMove={() => showEvent('Pointer moved')}>Move pointer here</div>
      case 'contextMenu':
        return <button className={buttonClass} onContextMenu={(e) => { e.preventDefault(); showEvent('Right-clicked') }}>Right-click me</button>
      case 'keyDown':
        return <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500" placeholder="Press a key here" onKeyDown={(e) => showEvent('Key pressed', e.key)} />
      case 'keyUp':
        return <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500" placeholder="Release a key here" onKeyUp={(e) => showEvent('Key released', e.key)} />
      case 'focus':
        return <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500" placeholder="Focus this input" onFocus={() => showEvent('Input focused')} />
      case 'blur':
        return <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500" placeholder="Focus, then click away" onBlur={() => showEvent('Input blurred')} />
      case 'change':
        return <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500" value={inputValue} onChange={(e) => { setInputValue(e.target.value); showEvent('Value changed', e.target.value) }} placeholder="Change this value" />
      case 'input':
        return <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500" defaultValue="" onInput={(e) => showEvent('Input received', e.currentTarget.value)} placeholder="Type something" />
      case 'submit':
        return <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); showEvent('Form submitted') }}><input required className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500" placeholder="Enter a value" /><button className={buttonClass} type="submit">Submit</button></form>
      case 'copy':
      case 'cut':
      case 'paste':
        return <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500" defaultValue="Select this text" onCopy={() => showEvent('Text copied')} onCut={() => showEvent('Text cut')} onPaste={() => showEvent('Text pasted')} placeholder="Try copy, cut, or paste" />
      case 'drag':
        return <div draggable className="cursor-grab rounded-lg bg-violet-100 px-4 py-2 text-center text-sm font-medium text-violet-800" onDragStart={() => showEvent('Drag started')}>Drag this item</div>
      case 'drop':
        return <div className="grid h-12 place-items-center rounded-lg border border-dashed border-violet-400 text-sm text-violet-700" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); showEvent('Item dropped') }}>Drop item here</div>
      case 'pointerDown':
        return <button className={buttonClass} onPointerDown={(e) => showEvent('Pointer pressed', e.pointerType)}>Press with pointer</button>
      case 'pointerUp':
        return <button className={buttonClass} onPointerUp={(e) => showEvent('Pointer released', e.pointerType)}>Press and release</button>
      case 'touchStart':
        return <button className={`${buttonClass} touch-none`} onTouchStart={() => showEvent('Screen touched')}>Touch here</button>
      case 'touchEnd':
        return <button className={`${buttonClass} touch-none`} onTouchEnd={() => showEvent('Touch ended')}>Touch and lift</button>
      case 'wheel':
        return <div className="grid h-12 place-items-center rounded-lg border border-dashed border-slate-300 text-sm text-slate-600" onWheel={() => showEvent('Wheel scrolled')}>Scroll wheel here</div>
      case 'scroll':
        return <div className="h-14 overflow-y-auto rounded-lg border border-slate-300 p-2 text-sm text-slate-600" onScroll={() => showEvent('Area scrolled')}><div className="h-24">Scroll inside this area to trigger the event.</div></div>
      default:
        return null
    }
  }

  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-mono text-lg font-bold text-violet-700">{event.name}</h2>
      <p className="mt-2 min-h-10 text-sm leading-5 text-slate-600">{event.description}</p>
      <div className="mt-4 flex min-h-12 items-center">{renderDemo()}</div>
      <p aria-live="polite" className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
        Result: {message}
      </p>
    </article>
  )
}

function Events() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">React Events</h1>
        <p className="mt-2 text-slate-600">
          Try these common React DOM events. Interact with each card to see its event handler run.
        </p>
      </header>
      <section aria-label="Interactive React event examples" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {eventList.map((event) => <EventCard key={event.name} event={event} />)}
      </section>
    </main>
  )
}

export default Events
