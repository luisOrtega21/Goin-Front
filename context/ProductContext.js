import React from 'react';

const ProductContext = React.createContext({
  addButtonDisabled: true,
  artist: 'Jack Stauber',
  genre: 'Edible Pop',
});

export default ProductContext;