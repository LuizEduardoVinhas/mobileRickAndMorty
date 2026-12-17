import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { InfiniteScrollCustomEvent } from '@ionic/angular';
import { Character } from '../core/models/rick-and-morty.models';
import { RickAndMortyService } from '../core/services/rick-and-morty.service';

@Component({
  selector: 'app-characters',
  templateUrl: 'characters.page.html',
  styleUrls: ['characters.page.scss'],
  standalone: false,
})
export class CharactersPage implements OnInit {
  characters: Character[] = [];
  name = '';
  status = '';
  species = '';
  gender = '';
  page = 1;
  hasNextPage = true;
  loading = false;
  errorMessage = '';

  constructor(private api: RickAndMortyService) {}

  ngOnInit(): void {
    this.load(true);
  }

  load(reset = false): void {
    if (reset) {
      this.characters = [];
      this.page = 1;
      this.hasNextPage = true;
    }
    if (this.loading) return;
    this.loading = true;
    this.errorMessage = '';
    this.api.getCharacters(this.page, {
      name: this.name,
      status: this.status,
      species: this.species,
      gender: this.gender,
    }).subscribe({
      next: response => {
        this.characters = [...this.characters, ...response.results];
        this.hasNextPage = response.info.next !== null;
        this.loading = false;
      },
      error: (error: HttpErrorResponse) => {
        this.loading = false;
        if (error.status === 404) {
          this.hasNextPage = false;
        } else {
          this.errorMessage = 'Não foi possível consultar os personagens. Verifique sua conexão e tente novamente.';
        }
      },
    });
  }

  applyFilters(): void {
    this.load(true);
  }

  loadMore(event: InfiniteScrollCustomEvent): void {
    if (!this.hasNextPage) {
      event.target.complete();
      return;
    }
    this.page++;
    this.api.getCharacters(this.page, {
      name: this.name,
      status: this.status,
      species: this.species,
      gender: this.gender,
    }).subscribe({
      next: response => {
        this.characters = [...this.characters, ...response.results];
        this.hasNextPage = response.info.next !== null;
        event.target.complete();
      },
      error: (error: HttpErrorResponse) => {
        if (error.status !== 404) {
          this.errorMessage = 'Não foi possível carregar mais personagens.';
        }
        event.target.complete();
      },
    });
  }
}
