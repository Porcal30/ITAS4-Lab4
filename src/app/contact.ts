import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section id="contact" class="max-w-2xl mx-auto text-center py-20">

      <h3 class="text-4xl font-bold mb-10">Contact Me</h3>

      <form #form="ngForm" (ngSubmit)="submit(form)"
            class="space-y-6 bg-white dark:bg-gray-900 
                   p-10 rounded-2xl shadow-xl
                   border border-gray-200 dark:border-gray-800">

        <input type="text"
               name="name"
               ngModel required
               placeholder="Your Name"
               class="w-full p-4 rounded-lg border 
                      dark:bg-gray-800 focus:ring-2 
                      focus:ring-blue-500 outline-none">

        <input type="email"
               name="email"
               ngModel required email
               placeholder="Your Email"
               class="w-full p-4 rounded-lg border 
                      dark:bg-gray-800 focus:ring-2 
                      focus:ring-blue-500 outline-none">

        <textarea name="message"
                  ngModel required
                  rows="4"
                  placeholder="Your Message"
                  class="w-full p-4 rounded-lg border 
                         dark:bg-gray-800 focus:ring-2 
                         focus:ring-blue-500 outline-none">
        </textarea>

        <button type="submit"
                [disabled]="form.invalid"
                class="w-full py-4 bg-blue-600 text-white 
                       rounded-xl hover:bg-blue-700 
                       transition shadow-lg">
          Send Message
        </button>

      </form>

    </section>
  `
})
export class Contact {

  submit(form: any) {
    if (form.valid) {
      alert("Message Sent Successfully!");
      form.reset();
    }
  }

}
