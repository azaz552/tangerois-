export const initialState = {
  products: [],
  filteredProducts: [],
  categories: [],
  selectedCategory: "Tous",
  priceRange: [0, 10000],
  originalRange: [0, 10000],
};

export const productReducer = (state, action) => {
  switch (action.type) {
    case "INIT_PRODUCTS":
      const categories = ["Tous", ...new Set(action.payload.map(p => p.category))];
      const prices = action.payload.map(p => p.price);
      const min = Math.min(...prices);
      const max = Math.max(...prices);
      return {
        ...state,
        products: action.payload,
        filteredProducts: action.payload,
        categories,
        priceRange: [min, max],
        originalRange: [min, max],
      };

    case "FILTER_PRODUCTS":
      // 🔧 Correction ici :
      const { category, min: minPrice, max: maxPrice } = action.payload;
      let filtered = state.products;

      if (category !== "Tous") {
        filtered = filtered.filter(p => p.category === category);
      }

      filtered = filtered.filter(p => p.price >= minPrice && p.price <= maxPrice);

      return {
        ...state,
        selectedCategory: category,
        priceRange: [minPrice, maxPrice],
        filteredProducts: filtered,
      };

    case "RESET_FILTERS":
      return {
        ...state,
        selectedCategory: "Tous",
        priceRange: state.originalRange,
        filteredProducts: state.products,
      };

    default:
      return state;
  }
};
