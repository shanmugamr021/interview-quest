# Book · Forms
track: react
order: 49
tags: book
source: Shan's React Book (Books section)

What are controlled components? :: Inputs whose value comes from state and changes through onChange.
  > Simple: The input shows exactly what the state says. If you ignore onChange, typing appears to do nothing.
  > 🎤 **Say it in the interview:** A controlled component is a form element whose value is held in React state and updated through its change handler.
  > ❓ **Likely follow-up:** Warning about changing from uncontrolled to controlled? The value was undefined at first; initialise it with an empty string.
What are their characteristics and advantages? :: A value (or checked) from state and a change handler; the data is always available, easy to validate, format, disable buttons or reset.
  > Simple: Because the value is always in state you can, for example, force capital letters in a PAN number field or disable Submit until all fields are filled.
  > 🎤 **Say it in the interview:** They give a single source of truth, instant validation and formatting, and control over the UI based on input.
  > ❓ **Likely follow-up:** The cost? A render on every keystroke.
Controlled and uncontrolled: what is the difference? :: Compare them side by side:
  > _**Point**: Controlled · Uncontrolled_
  > **Value kept in**: React state · the DOM
  > **Read with**: state · ref or FormData
  > **Initial value**: value · defaultValue
  > **Validation**: on each change · usually on submit
  > 🧩 **Example:**
  > `const ref = useRef(null);`
  > `<input ref={ref} defaultValue="Shan" /> // read ref.current.value on submit`
  > 🎤 **Say it in the interview:** Controlled inputs keep the value in React state; uncontrolled inputs keep it in the DOM and are read with a ref or FormData.
  > ❓ **Likely follow-up:** Which is a file input? Always uncontrolled.
When is uncontrolled better? :: Large forms where re-rendering on each key is costly, file inputs, and wrapping non React widgets.
  > Simple: A long survey where nothing depends on a value until submission does not need a render per key.
  > 🎤 **Say it in the interview:** For simple or very large forms, file inputs and integration with non React code.
  > ❓ **Likely follow-up:** Which library uses this approach? React Hook Form.
How do you handle forms? :: React 19 also supports <form action={fn}> with useActionState.
  > `function Signup() {`
  > `const [form, setForm] = useState({ name: '', email: '' });`
  > `const change = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));`
  > `const submit = e => { e.preventDefault(); send(form); };`
  > `return (`
  > `<form onSubmit={submit}>`
  > Simple: Read the flow: state holds both fields; name on each input tells the handler which to update; preventDefault stops the page reload; submit sends the object.
  > 🎤 **Say it in the interview:** I keep values in state, update them on change, handle onSubmit with preventDefault and send the data; React 19 also offers form actions.
  > ❓ **Likely follow-up:** Why handle submit on the form and not the button? So pressing Enter also works.
How do you handle many fields? :: One state object and one handler that uses e.target.name, as above.
  > Simple: [e.target.name] is a computed property name: it uses the input's name as the key.
  > 🎤 **Say it in the interview:** I store an object and use one change handler keyed by the input's name attribute.
  > ❓ **Likely follow-up:** And checkboxes? Read checked instead of value.
How do you validate a controlled form? :: For larger forms use React Hook Form with a schema library such as Zod. Always validate on the server too.
  > `const errors = {};`
  > `if (!form.name.trim()) errors.name = 'Name is required';`
  > `if (!form.email.includes('@')) errors.email = 'Enter a valid email';`
  > `const canSave = Object.keys(errors).length === 0;`
  > Simple: Validate on three occasions: as help while editing, on submit, and on the server, which is the only trustworthy one.
  > 🎤 **Say it in the interview:** I derive error messages from the current values, show them at a suitable time and validate again on the server, using libraries like React Hook Form with Zod for larger forms.
  > ❓ **Likely follow-up:** Should errors be state? Usually derived, unless they come from the server. CHAPTER 11
