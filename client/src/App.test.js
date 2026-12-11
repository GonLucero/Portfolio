import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows current roles, work history and CV downloads', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('AI Engineer');
  expect(screen.getByRole('heading', { name: 'Adecoagro' })).toBeInTheDocument();
  expect(screen.getByText('Jun. 2022 — Nov. 2026')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'CV en español ↓' })).toHaveAttribute('href', '/files/Gonzalo_Lucero_CV.pdf');
  expect(screen.getByRole('link', { name: 'CV in English ↓' })).toHaveAttribute('href', '/files/Gonzalo_Lucero_CV_EN.pdf');
});

test('project filters show only the matching work and can be reset', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'IA', exact: true }));
  expect(screen.getByRole('heading', { name: 'LegalMove', exact: true })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Playlog / Videogames', exact: true })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Mobile', exact: true }));
  expect(screen.getByRole('heading', { name: 'Fleet / LogiExpress', exact: true })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'LegalMove', exact: true })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Todos/ }));
  expect(screen.getByRole('heading', { name: 'Playlog / Videogames', exact: true })).toBeInTheDocument();
});

test('menu closes with Escape and recommendations cycle', () => {
  render(<App />);
  const menu = screen.getByRole('button', { name: /Menú/ });
  fireEvent.click(menu);
  expect(menu).toHaveAttribute('aria-expanded', 'true');
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(menu).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(screen.getByRole('button', { name: 'Siguiente recomendación' }));
  expect(screen.getByText('Allan Torres')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Recomendación anterior' }));
  expect(screen.getByText('Luis Rivera')).toBeInTheDocument();
});

test('shows five years, the profile photo in the header and a prominent studio link',()=>{render(<App/>);expect(screen.getByText('5 años',{exact:true})).toBeInTheDocument();expect(screen.getByRole('link',{name:'Gonzalo Lucero, inicio'}).querySelector('img')).toHaveAttribute('src','/profile.jpg');expect(document.querySelector('.nav-trama')).toHaveAttribute('href','https://trama-studios.netlify.app/')});
