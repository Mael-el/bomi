// @vitest-environment jsdom
import {afterEach, describe, expect, it} from 'vitest';
import {cleanup, render, screen, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import Mutualisation from './Mutualisation';

afterEach(cleanup);
describe('mutualisation fictive',()=>{
 it('répartit les coûts, compare et suit les lots jusqu’à leur réception individuelle',async()=>{
  const user=userEvent.setup();render(<Mutualisation/>);
  expect(screen.getByRole('button',{name:'Rejoindre ce transport mutualisé'})).toBeDisabled();
  await user.click(screen.getByRole('button',{name:'Créer la demande fictive'}));
  expect(screen.getByText('300 kg')).toBeInTheDocument();
  await user.click(screen.getByRole('button',{name:'Rejoindre ce transport mutualisé'}));
  const a=screen.getByRole('heading',{name:'Transporteur A'}).closest('.compare-card')!;
  await user.click(within(a as HTMLElement).getByRole('button',{name:'Choisir cette offre'}));
  expect(screen.getByText(/23[\s\u00a0\u202f]000 FCFA d’économie collective brute/)).toBeInTheDocument();
  expect(screen.getByText(/21[\s\u00a0\u202f]900 FCFA/)).toBeInTheDocument();
  await user.click(screen.getByRole('button',{name:/Simuler : chargement/}));
  await user.click(screen.getByRole('button',{name:/Simuler : en transit/}));
  await user.click(screen.getByRole('button',{name:/Simuler : arrivée/}));
  await user.click(screen.getByRole('button',{name:'Confirmer la réception simulée'}));
  expect(screen.getByRole('button',{name:'Réception simulée confirmée'})).toBeDisabled();
  await user.selectOptions(screen.getByLabelText('Lot à consulter (aperçu du jury)'),'BM-DEMO-B');
  expect(screen.getByRole('button',{name:'Confirmer la réception simulée'})).toBeEnabled();
  await user.click(screen.getByRole('button',{name:'Réinitialiser le scénario'}));
  expect(screen.getByRole('button',{name:'Rejoindre ce transport mutualisé'})).toBeDisabled();
 });
 it('ne regroupe pas une demande de trajet incompatible',async()=>{
  const user=userEvent.setup();render(<Mutualisation/>);
  const destination=screen.getByLabelText('Destination');await user.clear(destination);await user.type(destination,'Parakou');
  await user.click(screen.getByRole('button',{name:'Créer la demande fictive'}));
  expect(screen.getByText(/Cet exemple ne correspond pas/)).toBeInTheDocument();
  expect(screen.getByRole('button',{name:'Rejoindre ce transport mutualisé'})).toBeDisabled();
 });
});
