"use client";
import React, { useState } from "react";
import { useCart } from "@/components/header/CartContext";
import Link from "next/link";
import ProductDetails from "@/components/modal/ProductDetails";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface BlogGridMainProps {
  Slug: string;
  ProductImage: string;
  ProductTitle?: string;
  Price?: string;
}

const BlogGridMain: React.FC<BlogGridMainProps> = ({
  Slug,
  ProductImage,
  ProductTitle,
  Price,
}) => {
  type ModalType = "two" | null;
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const handleClose = () => setActiveModal(null);

  const [added, setAdded] = useState(false);

  const [quantity, setQuantity] = useState(1);

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart({
      id: Date.now(),
      image: ProductImage,
      title: ProductTitle ?? "Default Product Title",
      price: parseFloat(Price ?? "0"),
      quantity: quantity,
      active: true,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const addcart = () => toast("Successfully Add To Cart !");

  return (
    <>
      <div className="image-and-action-area-wrapper">
        <a href={`/shop/${Slug}`} className="thumbnail-preview">
          <div className="badge">
            <span>
              25% <br />
              Off
            </span>
            <i className="fa-solid fa-bookmark" />
          </div>
          <img src={ProductImage} alt="grocery" />
        </a>

        <div className="action-share-option">
          <span
            className="single-action openuptip cta-quickview product-details-popup-btn"
            data-flow="up"
            title="Quick View"
            onClick={() => setActiveModal("two")}
          >
            <i className="fa-regular fa-eye" />
          </span>
        </div>
      </div>

      <div className="body-content">
        <a href={`/shop/${Slug}`}>
          <h4 className="title">
            {ProductTitle ?? "How to growing your business"}
          </h4>
        </a>

        <span className="availability">500g Pack</span>

        <div className="price-area">
          <span className="current">{`$${Price}`}</span>
          <div className="previous">$36.00</div>
        </div>

    
        <div className="cart-counter-action">
          <div className="quantity-edit">
            <input
              type="text"
              className="input"
              value={quantity}
              readOnly
            />

            <div className="button-wrapper-action">
              <button className="button minus" onClick={decreaseQty}>
                <i className="fa-regular fa-chevron-down" />
              </button>

              <button className="button plus" onClick={increaseQty}>
                +<i className="fa-regular fa-chevron-up" />
              </button>
            </div>
          </div>

          <a
            href="#"
            className="rts-btn btn-primary radious-sm with-icon add-to-cart"
            onClick={(e) => {
              e.preventDefault();
              handleAdd();
              addcart();
            }}
          >
            <div className="btn-text">{added ? "Added" : "Add"}</div>

            <div className="arrow-icon">
              <i
                className={`fa-regular ${
                  added ? "fa-check" : "fa-cart-shopping"
                }`}
              />
            </div>

            <div className="arrow-icon">
              <i
                className={`fa-regular ${
                  added ? "fa-check" : "fa-cart-shopping"
                }`}
              />
            </div>
          </a>
        </div>
      </div>

      <ProductDetails
        show={activeModal === "two"}
        handleClose={handleClose}
        productImage={ProductImage}
        productTitle={ProductTitle ?? "Default Product Title"}
        productPrice={Price ?? "0"}
      />
    </>
  );
};

export default BlogGridMain;