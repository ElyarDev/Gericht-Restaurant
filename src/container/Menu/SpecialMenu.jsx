import React from 'react';

import images from '../../constants/images';
import data from '../../constants/data';

import './SpecialMenu.css';
import { MenuItem, SubHeading } from '../../components';

const SpecialMenu = () => (
  <div className='app__specialMenu flex__center section__padding' id='menu'>
    <div className='app__specialMenu-title'>
      <SubHeading text='Menu that fits your palatte' />
      <h1 className='headtext__cormorant'>Today's Special</h1>
    </div>

    {/* MENU */}
    <div className='app__specialMenu-menu'>
      {/* WINES */}
      <div className='app__specialMenu-menu_wine flex__center'>
        <p className='app__specialMenu-menu_heading'>Wine & Beer</p>
        <div className='app__specialMenu_menu_items'>
          {data.wines.map((wine, index) => {
            return (
              <MenuItem key={wine.title + index} title={wine.title} price={wine.price} tags={wine.tags} />
            )
          })}
        </div>
      </div>

      {/* MENU IMAGE */}
      <div className='app__specialMenu-menu_img'>
        <img src={images.menu} alt="menu img" />
      </div>

      {/* COCKTAILS */}
      <div className='app__specialMenu-menu_cocktails flex__center'>
        <p className='app__specialMenu-menu_heading'>Cocktails</p>
        <div className='app__specialMenu_menu_items'>
          {data.cocktails.map((cocktail, index) => {
            return (
              <MenuItem key={cocktail.title + index} title={cocktail.title} price={cocktail.price} tags={cocktail.tags} />
            )
          })}
        </div>
      </div>
    </div>

    {/* BUTTON */}
    <div style={{ marginTop: '15px' }}>
      <button type='button' className='custom__button'>View More</button>
    </div>
  </div>
);

export default SpecialMenu;
