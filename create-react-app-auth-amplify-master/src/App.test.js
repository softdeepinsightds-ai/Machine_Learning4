import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import App from './App';

it('renders without crashing', () => {
  localStorage.clear();
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});

it('opens the selected view from the sidebar', () => {
  localStorage.setItem('pulse-session', 'Ana');
  const div = document.createElement('div');
  act(() => {
    ReactDOM.render(<App />, div);
  });

  const projectsButton = Array.from(div.querySelectorAll('nav button'))
    .find((button) => button.textContent.includes('Proyectos'));
  act(() => {
    Simulate.click(projectsButton);
  });

  expect(div.querySelector('.topbar h1').textContent).toBe('Proyectos');
  expect(div.textContent).toContain('Marketing');

  ReactDOM.unmountComponentAtNode(div);
  localStorage.clear();
});
