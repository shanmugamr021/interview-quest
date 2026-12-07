# Book · Forms
track: angular
order: 47
tags: book
source: Shan's Angular Book (Books section)

What are Angular forms and their types? :: Tools to collect, track and validate input. Template driven forms are declared in the HTML; reactive forms are built in the class; signal forms (stable in Angular 22) use a signal as the model.
  > Simple: All three types track the same state; they differ in where the form is described. In template driven forms the HTML describes it. In reactive forms the TypeScript class describes it. In signal forms your data is a signal and rules are declared against it.
  > 🎤 **Say it in the interview:** Angular forms manage input, validation and state. There are template driven forms for simple cases, reactive forms for complex and testable cases, and signal forms, which became stable in Angular 22.
  > ❓ **Likely follow-up:** Which would you pick for a new project? Signal forms or reactive forms for anything non trivial; follow the existing standard in a current code base.
Compare template driven and reactive forms :: Compare them side by side:
  > _**Point**: Template driven · Reactive_
  > **Defined in**: template · class
  > **Module**: FormsModule · ReactiveFormsModule
  > **Validation**: attributes · functions
  > **Testing**: harder · easier
  > **Best for**: small forms · large, dynamic forms
  > Simple: Imagine a form where adding a "company" checkbox must add three required fields. In template driven forms the logic spreads through the HTML. In reactive forms you add controls in code, test it without a browser and keep the template simple.
  > 🎤 **Say it in the interview:** Template driven forms are quick and declared in the template using ngModel. Reactive forms define the model in the class with FormGroup and FormControl, giving explicit control, easier testing and dynamic behaviour.
  > ❓ **Likely follow-up:** Which is synchronous? Reactive form updates are synchronous; template driven controls are set up asynchronously, which affects testing.
How do you set up a template driven form? :: Import FormsModule. Each control needs a name and ngModel.
  > `<form #f="ngForm" (ngSubmit)="save(f.value)">`
  > `<input name="email" ngModel>`
  > `<button type="submit">Save</button>`
  > `</form>`
  > Simple: ngModel registers the control with the form, and name becomes its key. #f="ngForm" gives you the form object, whose value is an object like { email: 'a@b.com' }. If a field is missing from the value, the usual reason is a missing ngModel.
  > 🎤 **Say it in the interview:** I import FormsModule, add ngModel and a name to each control, take a reference to ngForm and handle ngSubmit.
  > ❓ **Likely follow-up:** How do you pre fill it? Bind with [(ngModel)] to a property of the class.
How do you apply required validation in template driven forms? :: States: valid/invalid, touched/untouched, dirty/pristine.
  > `<input name="email" ngModel required email #email="ngModel">`
  > `@if (email.invalid && email.touched) { <small>Enter a valid email</small> }`
  > `<button [disabled]="f.invalid">Save</button>`
  > Simple: Show errors only after the user has had a chance: invalid && touched. A form that shows red messages before typing feels hostile. Angular also adds CSS classes such as ng-invalid and ng-touched, which you can style.
  > 🎤 **Say it in the interview:** I add validator attributes such as required, email or minlength, export ngModel to a reference variable and show messages when the control is invalid and touched.
  > ❓ **Likely follow-up:** Should the submit button be disabled? It is common, but an alternative that helps users is to allow the click and then mark all fields as touched to show what is wrong.
What are FormGroup and FormControl? :: A FormControl tracks one field. A FormGroup holds several controls as one unit. A FormArray holds a list of controls.
  > `FormGroup (user)`
  > _**FormControl**: FormControl · FormArray_
  > `name                email     phones`
  > Simple: A control is one box on a paper form. A group is a section such as "Address". An array is a repeating part such as "add another phone number". Validity rolls upwards: if one control is invalid, its group and the whole form are invalid.
  > 🎤 **Say it in the interview:** FormControl tracks the value and validation of one input, FormGroup combines controls into one object and FormArray manages a dynamic list of controls.
  > ❓ **Likely follow-up:** setValue or patchValue? setValue needs every field; patchValue updates only the fields given.
How do you set up a reactive form? :: Compare them side by side:
  > `private fb = inject(FormBuilder);`
  > `form = this.fb.nonNullable.group({`
  > `name: ['', Validators.required],`
  > `email: ['', [Validators.required, Validators.email]]`
  > `});`
  > `save() { if (this.form.valid) console.log(this.form.getRawValue()); }`
  > Simple: FormBuilder is just a shorter way to write new FormGroup(...). nonNullable makes reset return the initial values instead of null and gives cleaner types. getRawValue() includes disabled fields, which value leaves out.
  > 🎤 **Say it in the interview:** I build a FormGroup in the class, usually with FormBuilder, bind it with formGroup and formControlName, and submit with ngSubmit after checking validity.
  > ❓ **Likely follow-up:** How do you react to a field changing? Subscribe to its valueChanges observable.
How do you validate reactive forms? :: Use built in validators (required, minLength, pattern, email) or write your own. A validator returns null when valid. Async validators return an Observable or Promise (for example "is this email taken?").
  > `const noSpace: ValidatorFn = c =>`
  > `/\s/.test(c.value) ? { noSpace: true } : null;`
  > `@if (form.controls.name.hasError('required')) { <small>Name is required</small> }`
  > Simple: A validator is a small function: receive the control, return null if all is well or an object describing the problem. A rule involving two fields, such as password and confirm password, is placed on the group:
  > 🧩 **Example:**
  > `const match: ValidatorFn = g =>`
  > `g.get('password')!.value === g.get('confirm')!.value ? null : { mismatch: true };`
  > `this.fb.group({ password: [''], confirm: [''] }, { validators: match });`
  > 🎤 **Say it in the interview:** Reactive forms use built in or custom validator functions on controls or groups, plus async validators for server checks, and the template reads the error keys to show messages.
  > ❓ **Likely follow-up:** When do async validators run? Only after the synchronous validators pass. CHAPTER 9
