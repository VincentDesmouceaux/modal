import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import Header from './components/Header';
import Modal from './components/Modal';
test('header toggles visibility',()=>{const fn=jest.fn();render(<Header visible={false} setVisible={fn}/>);fireEvent.click(screen.getByRole('button'));expect(fn).toHaveBeenCalledWith(true);});
test('modal closes',()=>{const fn=jest.fn();render(<Modal setVisible={fn}/>);fireEvent.click(screen.getByRole('button',{name:'X'}));expect(fn).toHaveBeenCalledWith(false);});
