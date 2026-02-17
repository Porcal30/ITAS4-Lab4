import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section class="min-h-screen flex flex-col justify-center items-center text-center px-6">

      <div class="space-y-8 max-w-3xl">

        <!-- Profile Image -->
        <div class="relative w-fit mx-auto">

          <img 
            src="images/profile.jpg"
            alt="Your Name Profile Picture"
            class="w-44 h-44 md:w-52 md:h-52 
                   rounded-full object-cover 
                   border-4 border-blue-500 
                   shadow-2xl">

          <!-- Glow Effect -->
          <div class="absolute inset-0 rounded-full 
                      bg-gradient-to-tr from-blue-500 
                      to-purple-600 opacity-20 
                      blur-2xl -z-10">
          </div>

        </div>

        <!-- Name -->
        <h2 class="text-4xl md:text-6xl font-extrabold leading-tight">
          Hi, I'm 
          <span class="text-transparent bg-clip-text 
                       bg-gradient-to-r 
                       from-blue-500 to-purple-600">
            Christian Porcal
          </span>
        </h2>

        <!-- Description -->
        <p class="text-lg md:text-xl text-gray-600 dark:text-gray-400">
          Frontend Developer crafting modern, responsive,
          and accessible web applications using Angular,
          Tailwind CSS, and modern web technologies.
        </p>

        <!-- Buttons -->
        <div class="flex justify-center gap-4 flex-wrap">

          <a href="#projects"
             class="px-6 py-3 bg-blue-600 text-white 
                    rounded-xl shadow-lg 
                    hover:bg-blue-700 hover:scale-105
                    transition duration-300">
            View Projects
          </a>

          <a href="#contact"
             class="px-6 py-3 border 
                    border-gray-400 dark:border-gray-600 
                    rounded-xl 
                    hover:bg-gray-200 dark:hover:bg-gray-800 
                    transition duration-300">
            Contact Me
          </a>

        </div>

      </div>

    </section>
  `
})
export class Hero {}
