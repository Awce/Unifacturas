'use client'

import { useState } from 'react'
import Image from 'next/image'

interface Breadcrumb {
  id: number;
  name: string;
  href: string;
}

interface ProductImage {
  src: string;
  alt: string;
}

interface ColorOption {
  name: string;
  class: string;
  selectedClass: string;
}

interface SizeOption {
  name: string;
  inStock: boolean;
}

interface Product {
  name: string;
  price: string;
  href: string;
  breadcrumbs: Breadcrumb[];
  images: ProductImage[];
  colors: ColorOption[];
  sizes: SizeOption[];
  description: string;
  highlights: string[];
  details: string;
}

const product: Product = {
  name: 'Basic Tee 6-Pack',
  price: '$192',
  href: '#',
  breadcrumbs: [
    { id: 1, name: 'Men', href: '#' },
    { id: 2, name: 'Clothing', href: '#' },
  ],
  images: [
    {
      src: '/product-page-02-secondary-product-shot.jpg',
      alt: 'Two each of gray, white, and black shirts laying flat.',
    },
    {
      src: '/product-page-02-tertiary-product-shot-01.jpg',
      alt: 'Model wearing plain black basic tee.',
    },
    {
      src: '/product-page-02-tertiary-product-shot-02.jpg',
      alt: 'Model wearing plain gray basic tee.',
    },
    {
      src: '/product-page-02-featured-product-shot.jpg',
      alt: 'Model wearing plain white basic tee.',
    },
  ],
  colors: [
    { name: 'White', class: 'bg-white', selectedClass: 'ring-gray-400' },
    { name: 'Gray', class: 'bg-gray-200', selectedClass: 'ring-gray-400' },
    { name: 'Black', class: 'bg-gray-900', selectedClass: 'ring-gray-900' },
  ],
  sizes: [
    { name: 'XXS', inStock: false },
    { name: 'XS', inStock: true },
    { name: 'S', inStock: true },
    { name: 'M', inStock: true },
    { name: 'L', inStock: true },
    { name: 'XL', inStock: true },
    { name: '2XL', inStock: true },
    { name: '3XL', inStock: true },
  ],
  description:
    'The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options.',
  highlights: [
    'Hand cut and sewn locally',
    'Dyed with our proprietary colors',
    'Pre-washed & pre-shrunk',
    'Ultra-soft 100% cotton',
  ],
  details:
    'The 6-Pack includes two black, two white, and two heather gray Basic Tees.',
}

export default function ProductPage() {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0])
  const [selectedSize, setSelectedSize] = useState<SizeOption>(product.sizes[2])


  return (
    <div className="bg-white p-6">
      <div className="pt-6">
        <nav aria-label="Breadcrumb">
          <ol className="flex space-x-2">
            {product.breadcrumbs.map((breadcrumb) => (
              <li key={breadcrumb.id}>
                <a href={breadcrumb.href} className="text-sm text-gray-500 hover:text-gray-900">
                  {breadcrumb.name}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {product.images.map((image, index) => (
            <Image key={index} src={image.src} alt={image.alt} width={500} height={500} className="rounded-lg" />
          ))}
        </div>

        <div className="mt-6">
          <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
          <p className="text-lg text-gray-700">{product.price}</p>
          <p className="mt-4 text-gray-600">{product.description}</p>
        </div>

        <div className="mt-4">
          <h3 className="text-md font-semibold text-gray-900">Available Colors</h3>
          <div className="flex space-x-2 mt-2">
            {product.colors.map((color) => (
              <button key={color.name} className={`w-8 h-8 rounded-full border ${color.class} ${selectedColor.name === color.name ? color.selectedClass : ''}`} onClick={() => setSelectedColor(color)}></button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <h3 className="text-md font-semibold text-gray-900">Sizes</h3>
          <div className="flex space-x-2 mt-2">
            {product.sizes.map((size) => (
              <button key={size.name} className={`px-3 py-1 border rounded-md ${size.inStock ? 'bg-gray-200' : 'bg-gray-400 cursor-not-allowed'}`} disabled={!size.inStock} onClick={() => setSelectedSize(size)}>
                {selectedSize.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-md font-semibold text-gray-900">Product Highlights</h3>
          <ul className="list-disc ml-4 text-gray-600">
            {product.highlights.map((highlight, index) => (
              <li key={index}>{highlight}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
