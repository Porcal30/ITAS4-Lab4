import { Component } from '@angular/core';
import { Navbar } from './navbar';
import { Hero } from './hero';
import { About } from './about';
import { Skills } from './skills';
import { Projects } from './projects';
import { Contact } from './contact';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Navbar,
    Hero,
    About,
    Skills,
    Projects,
    Contact
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
  }

}
