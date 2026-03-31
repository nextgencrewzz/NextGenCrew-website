import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-works',
  imports: [],
  templateUrl: './works.html',
  styleUrl: './works.css',
})
export class Works {

  @ViewChild('workVideo') video!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const vid = this.video.nativeElement;

    vid.muted = true;
    vid.play().catch(() => {
      console.log('Autoplay blocked, retrying...');
    });
  }
}
