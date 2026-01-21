// rafce
import React from "react";
import { ShoppingCart } from "lucide-react";
import useEcomStore from "../../store/ecom-store";
import { numberFormat } from "../../utils/number";
import { motion } from "framer-motion";

const ProductCard = ({ item }) => {
  const actionAddtoCart = useEcomStore((state) => state.actionAddtoCart);
  // console.log(item)
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.5,
      }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <div className="border rounded-md shadow-md p-2 w-48">
        <div>
          {item.images && item.images.length > 0 ? (
            <div className="w-full h-40 overflow-hidden rounded-md bg-gray-100">
              <img
                src={item.images[0].url}
                className="w-full h-full object-cover object-center transition-transform duration-200 hover:scale-110"
              />
            </div>
          ) : (
            <div className="w-full h-40 bg-gray-200 rounded-md flex items-center justify-center shadow">
              No Image
            </div>
          )}
        </div>

        <div className="py-2">
          <p className="text-sm font-semibold leading-tight line-clamp-3">{item.title}</p>
          <p className="text-sm text-gray-500 line-clamp-2 min-h-[2.5rem]">{item.description || " "}</p>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm font-bold">{numberFormat(item.price)}</span>
          <button
            onClick={() => actionAddtoCart(item)}
            className="bg-blue-500 rounded-md
                p-2 hover:bg-blue-700 shadow-md 
                "
          >
            <ShoppingCart />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
