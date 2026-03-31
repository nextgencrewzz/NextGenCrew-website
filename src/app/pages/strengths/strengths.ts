import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-strengths',
  imports: [],
  templateUrl: './strengths.html',
  styleUrl: './strengths.css',
})
export class Strengths {
@ViewChild('heroVideo') video!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const vid = this.video.nativeElement;

    vid.muted = true;
    vid.play().catch(() => {
      console.log('Autoplay blocked, retrying...');
    });
  }

}
