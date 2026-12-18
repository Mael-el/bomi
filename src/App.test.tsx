// @vitest-environment jsdom
import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import {cleanup, render, screen, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import {App} from './main';
import axe from 'axe-core';

afterEach(cleanup);
beforeEach(()=>sessionStorage.clear());
describe('vitrine Bômî',()=>{
 it('ouvre et referme la navigation mobile avec un lien accessible',async()=>{
  const user=userEvent.setup();render(<App/>);
  const toggle=screen.getByRole('button',{name:'Ouvrir le menu'});
  await user.click(toggle);expect(toggle).toHaveAttribute('aria-expanded','true');
  const nav=screen.getByRole('navigation',{name:'Navigation principale'});
  await user.click(within(nav).getByRole('link',{name:'La solution'}));
  expect(toggle).toHaveAttribute('aria-expanded','false');
 });
 it('crée un colis fictif, ouvre son suivi puis réinitialise les exemples',async()=>{
  const user=userEvent.setup();render(<App/>);
  await user.click(screen.getByRole('button',{name:'Ajouter un colis fictif'}));
  await user.type(screen.getByPlaceholderText('Ex. maïs'),'Igname');
  await user.type(screen.getByLabelText('Commune de départ'),'Dassa');
  await user.type(screen.getByLabelText('Commune de destination'),'Bohicon');
  expect(screen.getByText('Tarif de démonstration, non contractuel.')).toBeInTheDocument();
  await user.click(screen.getByRole('button',{name:'Ajouter le colis fictif'}));
  expect(screen.getByText('Colis fictif ajouté à la démo.')).toBeInTheDocument();
  await user.click(screen.getByRole('button',{name:/Igname/}));
  expect(screen.getByText('Étapes du parcours')).toBeInTheDocument();
  await user.click(screen.getByRole('button',{name:'Comprendre le parcours USSD'}));
  expect(screen.getByText(/Cette démo ne réalise ni ne vérifie de paiement/)).toBeInTheDocument();
  await user.click(screen.getByRole('button',{name:'Réinitialiser la démo'}));
  expect(screen.queryByText('Igname')).not.toBeInTheDocument();
  expect(screen.getByText('La démo a été réinitialisée.')).toBeInTheDocument();
 });
 it('refuse un départ identique à la destination',async()=>{
  const user=userEvent.setup();render(<App/>);
  await user.click(screen.getByRole('button',{name:'Ajouter un colis fictif'}));
  await user.type(screen.getByPlaceholderText('Ex. maïs'),'Maïs');
  await user.type(screen.getByLabelText('Commune de départ'),'Bohicon');
  await user.type(screen.getByLabelText('Commune de destination'),'Bohicon');
  await user.click(screen.getByRole('button',{name:'Ajouter le colis fictif'}));
  expect(screen.getByText('Le départ et la destination doivent être différents.')).toBeInTheDocument();
 });
 it('ferme le menu avec Échap et rend le focus au bouton',async()=>{
  const user=userEvent.setup();render(<App/>);
  const toggle=screen.getByRole('button',{name:'Ouvrir le menu'});
  await user.click(toggle);await user.keyboard('{Escape}');
  expect(toggle).toHaveAttribute('aria-expanded','false');expect(toggle).toHaveFocus();
 });
 it('ne présente pas de violation structurelle axe dans la démo',async()=>{
  const {container}=render(<App/>);
  const results=await axe.run(container,{rules:{'color-contrast':{enabled:false},region:{enabled:false}}});
  expect(results.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
 });
});
