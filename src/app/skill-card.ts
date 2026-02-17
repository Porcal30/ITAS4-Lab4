import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skill-card',
  standalone: true,
  template: `
    <div class="p-8 rounded-2xl shadow-lg 
                bg-white dark:bg-gray-900
                border border-gray-200 dark:border-gray-800
                hover:-translate-y-2 hover:shadow-2xl 
                transition duration-300">

      <h4 class="text-2xl font-semibold mb-4 text-blue-600">
        {{title}}
      </h4>

      <p class="text-gray-600 dark:text-gray-400">
        {{description}}
      </p>

    </div>
  `
})
export class SkillCard {
  @Input() title!: string;
  @Input() description!: string;
}
