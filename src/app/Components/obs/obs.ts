import { Component, OnDestroy, OnInit } from '@angular/core';
import { fromEvent, Observable, Subscription, take } from 'rxjs';

@Component({
  selector: 'app-obs',
  imports: [],
  templateUrl: './obs.html',
  styleUrl: './obs.css'
})
export class Obs implements OnInit, OnDestroy{
  sub! : Subscription

  obsSub = new Observable(observable => {
    setTimeout(() => {
      observable.next("one")
    }, 2000)

    setTimeout(() => {
      observable.next("two")
    }, 4000)

    setTimeout(() => {
      observable.complete()
    }, 6000)
  })

  ngOnInit(): void {
    this.sub = this.obsSub.subscribe({
      next:(data) => {
        console.log(data);
      },
      error(err) {
        console.log(err);
      },
      complete(){
        console.log("completed");
        
      }
    })

    const obs = fromEvent(document, "click").pipe(take(5))
    obs.subscribe(data => console.log("a click"));

  }

  ngOnDestroy(): void {
    this.sub.unsubscribe()
  }

  

}
