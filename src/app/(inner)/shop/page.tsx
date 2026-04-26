"use client";
import HeaderOne from "@/components/header/HeaderOne";
import { useState, Suspense } from 'react';
import ShopMain from "./ShopMain";
import ShopMainList from "./ShopMainList";
import { products } from "@/lib/products";
import { categories } from "@/lib/category";
import FooterOne from "@/components/footer/FooterOne";
import { useSearchParams } from 'next/navigation';
import Link from "next/link";

interface PostType {
  category?: string;
  slug: string;
  image: string;
  title?: string;
  author?: string;
  publishedDate?: string;
  price?: string;
}

function ShopContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search')?.toLowerCase() || '';
  
  const [activeTab, setActiveTab] = useState<string>('tab1');
  const [selectedCategories, setSelectedCategories] = useState<string>('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(150);

  const getProductIndicesByCategory = (categoryId: string): number[] => {
    return products
      .map((p, index) => p.CategoryId === categoryId ? index : -1)
      .filter(index => index !== -1);
  };

  const categoryProductIndices: { [key: string]: number[] } = {};
  categories.forEach(cat => {
    categoryProductIndices[cat.Category] = getProductIndicesByCategory(cat.categoryId);
  });

  const brandProductIndices: { [key: string]: number[] } = {};

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev => prev === category ? '' : category);
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val)) setMinPrice(val);
  };
  
  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val)) setMaxPrice(val);
  };

  const getFilteredByCategoryProducts = (): any[] => {
    if (!selectedCategories) {
      return products;
    }

    const selectedIndices = categoryProductIndices[selectedCategories] || [];
    return selectedIndices.map(i => products[i]).filter(Boolean);
  };

  const getFilteredByBrandProducts = (): any[] => {
    if (selectedBrands.length === 0) {
      return products;
    }

    const selectedIndices = selectedBrands
      .map(brand => brandProductIndices[brand] || [])
      .flat();
    const uniqueSelectedIndices = Array.from(new Set(selectedIndices));
    return uniqueSelectedIndices.map(i => products[i]).filter(Boolean);
  };

  const productsByCategory = getFilteredByCategoryProducts();
  const productsByBrand = getFilteredByBrandProducts();

  const categoryIds = new Set(productsByCategory.map(p => p["ProductID"]));
  const brandIds = new Set(productsByBrand.map(p => p["ProductID"]));

  let combinedFilteredProducts: any[] = [];

  if (selectedCategories && selectedBrands.length > 0) {
    combinedFilteredProducts = productsByCategory.filter(p => brandIds.has(p["ProductID"]));
  } else if (selectedCategories) {
    combinedFilteredProducts = productsByCategory;
  } else if (selectedBrands.length > 0) {
    combinedFilteredProducts = productsByBrand;
  } else {
    combinedFilteredProducts = products;
  }

  const filteredProducts: any[] = combinedFilteredProducts
    .filter(product => {
      const productPrice = product["CurrentPrice"] || 0;
      if (productPrice < minPrice || productPrice > maxPrice) {
        return false;
      }

      if (!searchQuery) return true;
      const title = product["ProductName"]?.toLowerCase() || "";
      const category = product["ParentCategory"]?.toLowerCase() || "";
      return title.includes(searchQuery) || category.includes(searchQuery);
    });

  const handlePriceFilterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="shop-page">
      {/* Breadcrumb */}
      <div className="rts-navigation-area-breadcrumb bg_light-1">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="navigator-breadcrumb-wrapper">
                <Link href="/">Home</Link>
                <i className="fa-regular fa-chevron-right" />
                <a className="current" href="#">Shop</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-seperator bg_light-1">
        <div className="container">
          <hr className="section-seperator" />
        </div>
      </div>

      <div className="shop-grid-sidebar-area rts-section-gap">
        <div className="container">
          <div className="row g-0">
            {/* Sidebar */}
            <div className="col-xl-3 col-lg-12 pr--70 pr_lg--10 pr_sm--10 pr_md--5 rts-sticky-column-item">
              <div className="sidebar-filter-main theiaStickySidebar">
                {/* Price Filter */}
                <div className="single-filter-box">
                  <h5 className="title">Widget Price Filter</h5>
                  <div className="filterbox-body">
                    <form
                      action="#"
                      className="price-input-area"
                      onSubmit={handlePriceFilterSubmit}
                    >
                      <div className="half-input-wrapper">
                        <div className="single">
                          <label htmlFor="min">Min price</label>
                          <input
                            id="min"
                            type="number"
                            value={minPrice}
                            min={0}
                            onChange={handleMinPriceChange}
                          />
                        </div>
                        <div className="single">
                          <label htmlFor="max">Max price</label>
                          <input
                            id="max"
                            type="number"
                            value={maxPrice}
                            min={0}
                            onChange={handleMaxPriceChange}
                          />
                        </div>
                      </div>
                      <input
                        type="range"
                        className="range"
                        min={0}
                        max={150}
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(parseInt(e.target.value, 10))}
                      />
                      <div className="filter-value-min-max">
                        <span>
                          Price: ${minPrice} — ${maxPrice}
                        </span>
                        <button type="submit" className="rts-btn btn-primary">
                          Filter
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                {/* Categories */}
                <div className="single-filter-box">
                  <h5 className="title">Product Categories</h5>
                  <div className="filterbox-body">
                    <div className="category-wrapper">
                      {categories.map((cat, i) => (
                        <button
                          key={i}
                          onClick={() => handleCategoryChange(cat.Category)}
                          className={`category-btn ${selectedCategories === cat.Category ? 'active' : ''}`}
                        >
                          {cat.Category} ({cat.Items})
                        </button>
                      ))}
                    </div>
                  </div>
</div>
              </div>
            </div>


            {/* Main Content */}
            <div className="col-xl-9 col-lg-12">
              <div className="filter-select-area">
                <div className="top-filter">
                  <span>Showing {filteredProducts.length} results</span>
                  <div className="right-end">
                    <span>Sort: Short By Latest</span>
                    <div className="button-tab-area">
                      <ul className="nav nav-tabs" id="myTab" role="tablist">
                        <li className="nav-item" role="presentation">
                          <button
                            onClick={() => setActiveTab('tab1')}
                            className={`nav-link single-button ${activeTab === 'tab1' ? 'active' : ''}`}
                          >
                            <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
                              <rect x="0.5" y="0.5" width={6} height={6} rx="1.5" stroke="#2C3B28" />
                              <rect x="0.5" y="9.5" width={6} height={6} rx="1.5" stroke="#2C3B28" />
                              <rect x="9.5" y="0.5" width={6} height={6} rx="1.5" stroke="#2C3B28" />
                              <rect x="9.5" y="9.5" width={6} height={6} rx="1.5" stroke="#2C3B28" />
                            </svg>
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            onClick={() => setActiveTab('tab2')}
                            className={`nav-link single-button ${activeTab === 'tab2' ? 'active' : ''}`}
                          >
                            <svg width={16} height={16} viewBox="0 0 16 16" fill="none">
                              <rect x="0.5" y="0.5" width={6} height={6} rx="1.5" stroke="#2C3C28" />
                              <rect x="0.5" y="9.5" width={6} height={6} rx="1.5" stroke="#2C3C28" />
                              <rect x={9} y={3} width={7} height={1} fill="#2C3C28" />
                              <rect x={9} y={12} width={7} height={1} fill="#2C3C28" />
                            </svg>
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid or List view */}
              <div className="tab-content" id="myTabContent">
                <div className="product-area-wrapper-shopgrid-list mt--20 tab-pane fade show active">
                  {activeTab === 'tab1' && (
                    <div className="row g-4">
                      {filteredProducts.length > 0 ? (
                        filteredProducts.map((post: any, index: number) => {
                          const imageUrl = post["PrimaryImage"] || post["SecondaryImage"] || "";
                          return (
                            <div key={index} className="col-lg-20 col-lg-4 col-md-6 col-sm-6 col-12">
                              <div className="single-shopping-card-one">
                                <ShopMain
                                  Slug={post["ProductID"]?.toString() || String(index)}
                                  ProductImage={imageUrl}
                                  ProductTitle={post["ProductName"]}
                                  Price={post["CurrentPrice"]?.toString() || "0"}
                                />
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="col-12 text-center py-5">
                          <h2>No Product Found</h2>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="product-area-wrapper-shopgrid-list with-list mt--20">
                  {activeTab === 'tab2' && (
                    <div className="row">
                      {filteredProducts.length > 0 ? (
                        filteredProducts.map((post: any, index: number) => {
                          const imageUrl = post["PrimaryImage"] || post["SecondaryImage"] || "";
                          return (
                            <div key={index} className="col-lg-6">
                              <div className="single-shopping-card-one discount-offer">
                                <ShopMainList
                                  Slug={post["ProductID"]?.toString() || String(index)}
                                  ProductImage={imageUrl}
                                  ProductTitle={post["ProductName"]}
                                  Price={post["CurrentPrice"]?.toString() || "0"}
                                />
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="col-12 text-center py-5">
                          <h2>No Product Found</h2>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <HeaderOne />
      <Suspense fallback={
        <div className="text-center py-20">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading products...</p>
        </div>
      }>
        <ShopContent />
      </Suspense>
      <FooterOne />
    </>
  );
}