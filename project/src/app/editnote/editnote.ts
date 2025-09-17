import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-editnote',
  imports: [FormsModule],
  templateUrl: './editnote.html',
  styleUrl: './editnote.css'
})
export class Editnote implements OnInit {
  constructor(public activeRoute: ActivatedRoute) {

  }
  noteId: number = 0
  note: any = []
  title: any = ''
  noteContent: any = ''
  ngOnInit(): void {

    this.noteId
      = this.activeRoute.snapshot.params['id'];
    const notes = JSON.parse(localStorage['note']);
    // this.note = notes.find((item:any, index:any) => index!=== this.noteId)



    this.note = notes[this.noteId]
    console.log(this.note);

    this.note = this.note[this.noteId];
    this.title = this.note.title;
    this.noteContent = this.note.note
  }

  autoExpand() {
    const editCard = document.querySelector('.edit-card') as HTMLElement;
    const noteBox = document.querySelector('.note') as HTMLElement
    const titleBox = document.querySelector('.title') as HTMLElement
    editCard.style.height = "auto";
    editCard.style.height = noteBox.scrollHeight + titleBox.scrollHeight + 100 + 'px'

    if (this.title.legth > 10) {
      // console.log('greater');
    }
    else {
      // console.log('lesser');
    }
  }
  }
