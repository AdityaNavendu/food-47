import React from 'react';
import './ExploreMenu.css';
import { menu_list } from '../../assets/assets';
const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore Menu</h1>
      <p className="explore-menu-text">
        Discover a variety of options to enhance your experience. From trending
        topics to personalized recommendations, our Explore Menu is designed to
        help you find what you're looking for quickly and easily. Dive into the
        world of content that interests you the most, and enjoy a seamless
        browsing experience.
      </p>
      <div className="explore-menu-list">
        {menu_list.map((item, index) => {
          const isActive = category === item.menu_name;
          return (
            <div
              onClick={() =>
                setCategory(prev => (prev === item.menu_name ? "" : item.menu_name))
              }
              className={`explore-menu-item${isActive ? " active" : ""}`}
              key={index}
            >
              <img src={item.menu_image} alt={item.menu_name} />
              <p>{item.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr />
    </div>
  );
};

export default ExploreMenu;
