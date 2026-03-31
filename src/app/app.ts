import { Component, HostListener, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { About } from "./pages/about/about";
import { Hero } from "./pages/hero/hero";
import { Header } from "./core/header/header";
import { Services } from "./pages/services/services";
import { Packages } from './pages/packages/packages';
import { Contact } from './pages/contact/contact';
import { Footer } from './pages/footer/footer';
import { Strengths } from "./pages/strengths/strengths";
import { Works } from "./pages/works/works";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, About, Hero, Header, Services, Packages, Contact, Footer, Strengths, Works],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('nextGenCrew');
  loading = true;
  isDark = true;

  ngOnInit() {
    setTimeout(() => {
      this.loading = false;
    }, 2500);
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    document.body.classList.toggle('light-mode');
  }

  /* Cursor Glow */
  @HostListener('document:mousemove', ['$event'])
  moveCursor(e: MouseEvent) {
    const cursor = document.querySelector('.cursor') as HTMLElement;
    if (cursor) {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    }
  }

   /* Filmora Scroll Animation */
  @HostListener('window:scroll', [])
  onScroll() {
    const sections = document.querySelectorAll('section');
    sections.forEach((section: any) => {
      const top = section.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        section.classList.add('visible');
      }
    });
  }
}
