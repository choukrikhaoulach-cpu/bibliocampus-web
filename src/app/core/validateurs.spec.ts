import { FormControl, FormGroup } from '@angular/forms';
import { describe, expect, it } from 'vitest';
import { motsDePasseIdentiques, prenomMajuscule, telephoneMaroc } from './validateurs';

describe('prenomMajuscule', () => {
  it('accepte une majuscule simple', () => {
    expect(prenomMajuscule(new FormControl('Alice'))).toBeNull();
  });
  it('accepte une majuscule accentuée', () => {
    expect(prenomMajuscule(new FormControl('Élodie'))).toBeNull();
  });
  it('refuse une minuscule', () => {
    expect(prenomMajuscule(new FormControl('alice'))).toEqual({ majuscule: true });
  });
  it('accepte une valeur vide (required gère le reste)', () => {
    expect(prenomMajuscule(new FormControl(''))).toBeNull();
  });
});

describe('telephoneMaroc', () => {
  it('accepte un numéro sans espaces', () => {
    expect(telephoneMaroc(new FormControl('0612345678'))).toBeNull();
  });
  it('accepte un numéro avec espaces', () => {
    expect(telephoneMaroc(new FormControl('06 12 34 56 78'))).toBeNull();
  });
  it('accepte le format +212', () => {
    expect(telephoneMaroc(new FormControl('+212612345678'))).toBeNull();
  });
  it('refuse un numéro invalide', () => {
    expect(telephoneMaroc(new FormControl('0912345678'))).toEqual({ telephone: true });
  });
  it('accepte une valeur vide (champ facultatif)', () => {
    expect(telephoneMaroc(new FormControl(''))).toBeNull();
  });
});

describe('motsDePasseIdentiques', () => {
  it('accepte deux mots de passe identiques', () => {
    const g = new FormGroup({
      motDePasse: new FormControl('secret123'),
      confirmation: new FormControl('secret123'),
    });
    expect(motsDePasseIdentiques(g)).toBeNull();
  });
  it('refuse deux mots de passe différents', () => {
    const g = new FormGroup({
      motDePasse: new FormControl('secret123'),
      confirmation: new FormControl('autre'),
    });
    expect(motsDePasseIdentiques(g)).toEqual({ confirmation: true });
  });
  it('refuse un mot de passe manquant', () => {
    const g = new FormGroup({
      motDePasse: new FormControl(''),
      confirmation: new FormControl('secret123'),
    });
    expect(motsDePasseIdentiques(g)).toEqual({ confirmation: true });
  });
});