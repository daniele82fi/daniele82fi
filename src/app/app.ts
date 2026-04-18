import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SlicePipe } from '@angular/common';
import { GuestbookComponent } from './guestbook/guestbook.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SlicePipe, GuestbookComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Daniele');

  protected readonly skills = [
    { name: 'Angular', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'Python', level: 75 },
    { name: 'Docker', level: 70 },
  ];

  protected readonly projects = [
    {
      title: 'Portfolio Web App',
      description: 'Personal portfolio built with Angular and deployed on Vercel.',
      tags: ['Angular', 'TypeScript', 'SCSS'],
    },
    {
      title: 'REST API',
      description: 'Scalable REST API with Node.js, Express and MongoDB.',
      tags: ['Node.js', 'Express', 'MongoDB'],
    },
    {
      title: 'Data Pipeline',
      description: 'Automated data processing pipeline using Python and Docker.',
      tags: ['Python', 'Docker', 'CI/CD'],
    },
  ];
}
