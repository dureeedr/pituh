import { RawImg } from "@/components";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

const productData = {
  "refined-granite-fish": {
    name: "Refined Granite Fish",
    price: "$ 13.23 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3ca24723b22d_m1.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "Eaque dolores natus quisquam autem magni neque. Aut repudiandae beatae quos. Accusamus tempora tenetur iste cum. Et eos quod maxime ducimus mollitia rerum et. Animi modi libero suscipit et eos et."
  },
  "pinot-noir-rose": {
    name: "Pinot Noir Rose",
    price: "$ 18.54 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cba7923b22a_m2.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque suscipit vitae quam quis sagittis. Praesent tempus odio elit, id mollis nunc sodales in."
  },
  "savignon-blanc": {
    name: "Savignon Blanc",
    price: "$ 32.59 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c1f5b23b227_m3.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "Eaque dolores natus quisquam autem magni neque. Aut repudiandae beatae quos. Accusamus tempora tenetur iste cum. Et eos quod maxime ducimus mollitia rerum et. Animi modi libero suscipit et eos et. Quas nihil deserunt voluptas et ipsum dolores quis."
  },
  "cabernet-savignon": {
    name: "Cabernet Savignon",
    price: "$ 49.92 USD", 
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3bbb23b228_m4.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "Premium Cabernet Savignon with rich, bold flavors and elegant tannins. Perfect for special occasions and fine dining experiences."
  },
  "cabernet-savignon-black": {
    name: "Cabernet Savignon Black",
    price: "$ 22.70 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c654723b22f_m5.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "Dark and mysterious Cabernet Savignon with deep, complex flavors. A limited edition wine with exceptional character."
  },
  "cabernet-savignon-gren": {
    name: "Cabernet Savignon Gren",
    price: "$ 91.28 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3cd1fa23b230_m6.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "The finest Cabernet Savignon from our premium Gren collection. Aged to perfection with exceptional complexity and depth."
  },
  "pinot-noir-rose-red": {
    name: "Pinot Noir Rose Red",
    price: "$ 17.86 USD",
    images: [
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c2b6623b231_m8.png",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3ed223b234_m3p.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3f6e23b23e_p2.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3d1d23b241_p3.jpg",
      "https://cdn.prod.website-files.com/5f88225b697f3c041723b078/5f88225b697f3c3e0a23b244_p4.jpg"
    ],
    description: "A vibrant and refreshing Pinot Noir Rose with bright red fruit flavors and elegant acidity. Perfect for summer evenings."
  }
};

export default function ProductDetailEnhanced() {
  const { productName } = useParams();
  const product = productData[productName as keyof typeof productData];
  const [selectedOption, setSelectedOption] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addItem, openCart } = useCart();

  if (!product) {
    return <div>Product not found</div>;
  }

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();

    addItem({
      id: `${productName}-${selectedOption || 'default'}`,
      name: product.name,
      price: product.price,
      image: product.images[0],
      option: selectedOption || undefined,
      quantity: quantity
    });

    openCart();
  };

  return (
    <div 
      className="flex items-center pt-24 relative bg-black"
      style={{ 
        alignItems: "center", 
        display: "flex", 
        paddingTop: "100px", 
        position: "relative", 
        backgroundColor: "rgb(13, 13, 13)" 
      }}
    >
      <div
        className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8"
        style={{
          display: "grid",
          gap: "32px",
          gridTemplateColumns: "1fr 1fr",
          marginLeft: "auto",
          marginRight: "auto",
          maxWidth: "1200px",
          width: "100%"
        }}
      >
        {/* Image Gallery Column */}
        <div 
          className="flex flex-col items-center self-stretch h-full pb-80"
          style={{
            alignItems: "center",
            alignSelf: "stretch",
            display: "flex",
            flexDirection: "column",
            flexFlow: "column nowrap",
            height: "100%",
            justifyContent: "center",
            paddingBottom: "320px"
          }}
        >
          {product.images.map((image, index) => (
            <RawImg
              key={index}
              loading="lazy"
              alt=""
              image={image}
              css={{
                maxWidth: "100%",
                overflowClipMargin: "content-box",
                overflowX: "clip",
                overflowY: "clip",
                verticalAlign: "middle",
                width: "100%",
                marginTop: index > 0 ? "40px" : "0"
              }}
            />
          ))}

          {/* Image Navigation Dots */}
          <div 
            className="sticky mt-auto"
            style={{
              bottom: "48%",
              left: "40px",
              marginRight: "auto",
              marginTop: "-50%",
              position: "sticky",
              top: "0px",
              transitionDuration: "0.2s",
              transitionProperty: "opacity"
            }}
          >
            <div 
              className="grid gap-4 h-25 w-20"
              style={{
                display: "grid",
                gap: "16px",
                gridGap: "16px",
                gridRowGap: "16px",
                gridTemplate: "auto auto 1fr / auto",
                gridTemplateRows: "auto",
                height: "100px",
                rowGap: "16px",
                width: "80px"
              }}
            >
              {product.images.map((_, index) => (
                <a
                  key={index}
                  href={`#Image-${index + 2}`}
                  className={`self-center rounded-full justify-self-center max-w-full cursor-pointer ${
                    index === 0 
                      ? 'bg-red-700 h-2 w-2' 
                      : 'bg-gray-300 h-1 w-1'
                  }`}
                  style={{
                    alignSelf: "center",
                    backgroundColor: index === 0 ? "rgb(146, 7, 7)" : "rgb(229, 229, 229)",
                    borderBottomLeftRadius: "50%",
                    borderBottomRightRadius: "50%",
                    borderColor: "rgb(0, 0, 238)",
                    borderRadius: "50%",
                    borderTopLeftRadius: "50%",
                    borderTopRightRadius: "50%",
                    color: "rgb(0, 0, 238)",
                    cursor: "pointer",
                    gridArea: index === 0 ? "1 / 1 / 2 / 2" : "auto",
                    gridRow: index === 0 ? "1" : "auto",
                    height: index === 0 ? "8px" : "5px",
                    justifySelf: "center",
                    maxWidth: "100%",
                    outlineColor: "rgb(0, 0, 238)",
                    textDecoration: "underline solid rgb(0, 0, 238)",
                    textDecorationColor: "rgb(0, 0, 238)",
                    textDecorationLine: "underline",
                    textEmphasisColor: "rgb(0, 0, 238)",
                    width: index === 0 ? "8px" : "5px"
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Product Details Column */}
        <div 
          className="self-start sticky top-2"
          style={{
            alignSelf: "start",
            paddingRight: "60px",
            position: "sticky",
            top: "10px"
          }}
        >
          <div 
            className="border-b border-gray-600 mb-6 pb-6"
            style={{
              borderBottom: "1px solid rgb(44, 44, 44)",
              borderBottomStyle: "solid",
              borderBottomWidth: "1px",
              borderColor: "rgb(51, 51, 51) rgb(51, 51, 51) rgb(44, 44, 44)",
              marginBottom: "24px",
              paddingBottom: "24px",
              borderStyle: "none none solid"
            }}
          >
            <h1 
              className="text-white text-xl font-light leading-tight mb-2 uppercase"
              style={{
                borderColor: "rgb(255, 255, 255)",
                color: "rgb(255, 255, 255)",
                fontFamily: "italiana, sans-serif",
                fontSize: "20px",
                lineHeight: "44px",
                marginBottom: "10px",
                marginTop: "0",
                outlineColor: "rgb(255, 255, 255)",
                textDecorationColor: "rgb(255, 255, 255)",
                textEmphasisColor: "rgb(255, 255, 255)",
                textTransform: "uppercase"
              }}
            >
              {product.name}
            </h1>
            <div 
              className="text-red-700 mt-2 uppercase text-lg"
              style={{
                borderColor: "rgb(146, 7, 7)",
                color: "rgb(146, 7, 7)",
                fontFamily: '"kumbh sans", sans-serif',
                fontSize: "18px",
                marginTop: "10px",
                outlineColor: "rgb(146, 7, 7)",
                textDecorationColor: "rgb(146, 7, 7)",
                textEmphasisColor: "rgb(146, 7, 7)",
                textTransform: "uppercase"
              }}
            >
              {product.price}
            </div>
          </div>

          <div 
            className="mb-6 pb-6"
            style={{
              borderColor: "rgb(51, 51, 51) rgb(51, 51, 51) rgb(44, 44, 44)",
              marginBottom: "24px",
              paddingBottom: "24px"
            }}
          >
            <p 
              className="text-white text-lg font-light leading-relaxed mb-10"
              style={{
                borderColor: "rgb(255, 255, 255)",
                color: "rgb(255, 255, 255)",
                fontFamily: '"kumbh sans", sans-serif',
                fontSize: "18px",
                fontWeight: "300",
                lineHeight: "23.4px",
                marginBottom: "40px",
                outlineColor: "rgb(255, 255, 255)",
                textDecorationColor: "rgb(255, 255, 255)",
                textEmphasisColor: "rgb(255, 255, 255)"
              }}
            >
              {product.description}
            </p>
            <p 
              className="text-white text-lg font-light leading-relaxed mb-10"
              style={{
                borderColor: "rgb(255, 255, 255)",
                color: "rgb(255, 255, 255)",
                fontFamily: '"kumbh sans", sans-serif',
                fontSize: "18px",
                fontWeight: "300",
                lineHeight: "23.4px",
                marginBottom: "40px",
                outlineColor: "rgb(255, 255, 255)",
                textDecorationColor: "rgb(255, 255, 255)",
                textEmphasisColor: "rgb(255, 255, 255)"
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
              suscipit vitae quam quis sagittis. Praesent tempus odio elit, id
              mollis nunc sodales in. Sed nec felis vel leo accumsan laoreet. Ut
              a nibh iaculis, sollicitudin magna vitae, sagittis est. Nullam a
              justo sit amet neque elementum vulputate. Vestibulum a dui eros.
            </p>

            <div>
              <form
                className="mb-4"
                style={{ marginBottom: "15px" }}
                onSubmit={handleAddToCart}
              >
                <div role="group">
                  <div role="group">
                    <label 
                      className="text-white cursor-default text-sm leading-7 mb-0 uppercase"
                      style={{
                        borderColor: "rgb(255, 255, 255)",
                        color: "rgb(255, 255, 255)",
                        cursor: "default",
                        fontFamily: '"pt sans", sans-serif',
                        fontSize: "15px",
                        lineHeight: "27px",
                        marginBottom: "0",
                        outlineColor: "rgb(255, 255, 255)",
                        textDecorationColor: "rgb(255, 255, 255)",
                        textEmphasisColor: "rgb(255, 255, 255)",
                        textTransform: "uppercase"
                      }}
                    >
                      Option:
                    </label>
                    <select 
                      required
                      value={selectedOption}
                      onChange={(e) => setSelectedOption(e.target.value)}
                      style={{
                        alignItems: "center",
                        appearance: "auto",
                        backgroundColor: "rgb(13, 13, 13)",
                        borderBottom: "1px solid rgb(44, 44, 44)",
                        borderBottomStyle: "solid",
                        borderBottomWidth: "1px",
                        borderColor: "rgb(44, 44, 44)",
                        borderLeft: "1px solid rgb(44, 44, 44)",
                        borderLeftStyle: "solid",
                        borderLeftWidth: "1px",
                        borderRight: "1px solid rgb(44, 44, 44)",
                        borderRightStyle: "solid",
                        borderRightWidth: "1px",
                        borderStyle: "solid",
                        borderTop: "1px solid rgb(44, 44, 44)",
                        borderTopStyle: "solid",
                        borderTopWidth: "1px",
                        borderWidth: "1px",
                        color: "rgb(255, 255, 255)",
                        cursor: "default",
                        fontFamily: '"kumbh sans", sans-serif',
                        fontSize: "15px",
                        lineHeight: "normal",
                        marginBottom: "20px",
                        outlineColor: "rgb(255, 255, 255)",
                        paddingBottom: "12px",
                        paddingLeft: "12px",
                        paddingRight: "12px",
                        paddingTop: "12px",
                        textAlign: "left",
                        textDecorationColor: "rgb(255, 255, 255)",
                        textEmphasisColor: "rgb(255, 255, 255)",
                        textWrap: "nowrap",
                        verticalAlign: "middle",
                        whiteSpace: "pre",
                        whiteSpaceCollapse: "preserve",
                        width: "139px"
                      }}
                    >
                      <option value="" selected>
                        Select Option
                      </option>
                      <option value="1d67352cac15007dc3e9e3af31006fed">
                        0.75 l
                      </option>
                      <option value="a496040e5efeb537496382ad5c46d1bd">
                        1.5 l
                      </option>
                    </select>
                  </div>
                </div>
                
                <label 
                  htmlFor="quantity-79290ef34bfa15368aa4dd1228ab60c5"
                  className="text-white cursor-default text-sm leading-7 mb-0 uppercase"
                  style={{
                    borderColor: "rgb(255, 255, 255)",
                    color: "rgb(255, 255, 255)",
                    cursor: "default",
                    fontFamily: '"pt sans", sans-serif',
                    fontSize: "15px",
                    lineHeight: "27px",
                    marginBottom: "0",
                    outlineColor: "rgb(255, 255, 255)",
                    textDecorationColor: "rgb(255, 255, 255)",
                    textEmphasisColor: "rgb(255, 255, 255)",
                    textTransform: "uppercase"
                  }}
                >
                  Quantity:
                </label>
                <input 
                  type="number" 
                  pattern="^[0-9]+$" 
                  inputMode="numeric" 
                  name="commerce-add-to-cart-quantity-input" 
                  min="1" 
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  style={{
                    backgroundColor: "rgb(13, 13, 13)",
                    borderBottom: "1px solid rgb(44, 44, 44)",
                    borderBottomStyle: "solid",
                    borderBottomWidth: "1px",
                    borderColor: "rgb(44, 44, 44)",
                    borderLeft: "1px solid rgb(44, 44, 44)",
                    borderLeftStyle: "solid",
                    borderLeftWidth: "1px",
                    borderRight: "1px solid rgb(44, 44, 44)",
                    borderRightStyle: "solid",
                    borderRightWidth: "1px",
                    borderStyle: "solid",
                    borderTop: "1px solid rgb(44, 44, 44)",
                    borderTopStyle: "solid",
                    borderTopWidth: "1px",
                    borderWidth: "1px",
                    color: "rgb(255, 255, 255)",
                    cursor: "text",
                    fontFamily: '"kumbh sans", sans-serif',
                    fontSize: "15px",
                    marginBottom: "20px",
                    outlineColor: "rgb(255, 255, 255)",
                    overflowX: "clip",
                    overflowY: "clip",
                    paddingBottom: "12px",
                    paddingLeft: "12px",
                    paddingRight: "6px",
                    paddingTop: "12px",
                    textAlign: "center",
                    textDecorationColor: "rgb(255, 255, 255)",
                    textEmphasisColor: "rgb(255, 255, 255)",
                    width: "139px"
                  }}
                />
                
                <input 
                  type="submit" 
                  aria-busy="false" 
                  aria-haspopup="dialog" 
                  value="Add to Cart"
                  style={{
                    alignItems: "center",
                    borderBottom: "1px solid rgb(44, 44, 44)",
                    borderBottomStyle: "solid",
                    borderBottomWidth: "1px",
                    borderColor: "rgb(44, 44, 44)",
                    borderLeft: "1px solid rgb(44, 44, 44)",
                    borderLeftStyle: "solid",
                    borderLeftWidth: "1px",
                    borderRight: "1px solid rgb(44, 44, 44)",
                    borderRightStyle: "solid",
                    borderRightWidth: "1px",
                    borderStyle: "solid",
                    borderTop: "1px solid rgb(44, 44, 44)",
                    borderTopStyle: "solid",
                    borderTopWidth: "1px",
                    borderWidth: "1px",
                    color: "rgb(255, 255, 255)",
                    cursor: "pointer",
                    display: "flex",
                    fontFamily: '"kumbh sans", sans-serif',
                    justifyContent: "center",
                    lineHeight: "14px",
                    marginTop: "10px",
                    outlineColor: "rgb(255, 255, 255)",
                    overflowX: "clip",
                    overflowY: "clip",
                    paddingBottom: "20px",
                    paddingLeft: "15px",
                    paddingRight: "15px",
                    paddingTop: "20px",
                    textAlign: "center",
                    textDecorationColor: "rgb(255, 255, 255)",
                    textEmphasisColor: "rgb(255, 255, 255)",
                    textTransform: "uppercase",
                    textWrap: "nowrap",
                    transitionDuration: "0.4s",
                    transitionProperty: "background-color",
                    transitionTimingFunction: "ease-in-out",
                    userSelect: "none",
                    whiteSpace: "pre",
                    whiteSpaceCollapse: "preserve",
                    width: "100%",
                    backgroundColor: "transparent"
                  }}
                />
                
                <a 
                  aria-busy="false" 
                  aria-haspopup="false" 
                  href="/checkout"
                  className="hidden"
                  style={{
                    alignItems: "center",
                    borderBottom: "1px solid rgb(44, 44, 44)",
                    borderBottomStyle: "solid",
                    borderBottomWidth: "1px",
                    borderColor: "rgb(44, 44, 44)",
                    borderLeft: "1px solid rgb(44, 44, 44)",
                    borderLeftStyle: "solid",
                    borderLeftWidth: "1px",
                    borderRight: "1px solid rgb(44, 44, 44)",
                    borderRightStyle: "solid",
                    borderRightWidth: "1px",
                    borderStyle: "solid",
                    borderTop: "1px solid rgb(44, 44, 44)",
                    borderTopStyle: "solid",
                    borderTopWidth: "1px",
                    borderWidth: "1px",
                    color: "rgb(255, 255, 255)",
                    cursor: "pointer",
                    display: "none",
                    fontFamily: '"kumbh sans", sans-serif',
                    justifyContent: "center",
                    lineHeight: "14px",
                    marginTop: "10px",
                    outlineColor: "rgb(255, 255, 255)",
                    paddingBottom: "20px",
                    paddingLeft: "15px",
                    paddingRight: "15px",
                    paddingTop: "20px",
                    textAlign: "center",
                    textDecorationColor: "rgb(255, 255, 255)",
                    textEmphasisColor: "rgb(255, 255, 255)",
                    textTransform: "uppercase",
                    transitionDuration: "0.4s",
                    transitionProperty: "background-color",
                    transitionTimingFunction: "ease-in-out",
                    width: "100%"
                  }}
                >
                  Buy now
                </a>
              </form>
              
              <div 
                tabIndex={0}
                className="hidden"
                style={{
                  borderColor: "rgb(255, 255, 255)",
                  color: "rgb(255, 255, 255)",
                  display: "none",
                  fontFamily: '"kumbh sans", sans-serif',
                  marginTop: "10px",
                  outlineColor: "rgb(255, 255, 255)",
                  paddingBottom: "0",
                  paddingRight: "0",
                  paddingTop: "0",
                  textDecorationColor: "rgb(255, 255, 255)",
                  textEmphasisColor: "rgb(255, 255, 255)"
                }}
              >
                <div 
                  style={{
                    borderColor: "rgb(255, 255, 255)",
                    color: "rgb(255, 255, 255)",
                    fontFamily: '"kumbh sans", sans-serif',
                    outlineColor: "rgb(255, 255, 255)",
                    textDecorationColor: "rgb(255, 255, 255)",
                    textEmphasisColor: "rgb(255, 255, 255)"
                  }}
                >
                  This product is out of stock.
                </div>
              </div>
              
              <div 
                aria-live=""
                className="hidden"
                style={{
                  borderColor: "rgb(240, 90, 90)",
                  color: "rgb(240, 90, 90)",
                  display: "none",
                  fontFamily: '"kumbh sans", sans-serif',
                  marginTop: "10px",
                  outlineColor: "rgb(240, 90, 90)",
                  paddingBottom: "0",
                  paddingRight: "0",
                  paddingTop: "0",
                  textDecorationColor: "rgb(240, 90, 90)",
                  textEmphasisColor: "rgb(240, 90, 90)"
                }}
              >
                <div 
                  style={{
                    borderColor: "rgb(240, 90, 90)",
                    color: "rgb(240, 90, 90)",
                    fontFamily: '"kumbh sans", sans-serif',
                    outlineColor: "rgb(240, 90, 90)",
                    textDecorationColor: "rgb(240, 90, 90)",
                    textEmphasisColor: "rgb(240, 90, 90)"
                  }}
                >
                  Product is not available in this quantity.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
