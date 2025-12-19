import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import React from 'react'

export default function App() {
  return (
    <>
      <div className="header flex  justify-between p-3 px-10 mb-2">

        <h1 className="title text-4xl ">Fatorty</h1>
        <button className="btn btn-success text-amber-50">Add Product</button>

      </div>

      <table className='w-full'>
        <thead>
          <tr className='bg-cyan-500'>
            <th>-</th>
            <th>Phone Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className='bg-cyan-800 text-white'>
          <tr>
            <td>1</td>
            <td>iphone x</td>
            <td>20000</td>
            <td>2</td>
            <td><button className="btn btn-success m-2 text-amber-50">Edit</button>
              <button className="btn bg-amber-700 text-amber-50">Delete</button></td>
          </tr>
          <tr>
            <td>2</td>
            <td>iphone 12</td>
            <td>25000</td>
            <td>1</td>
            <td><button className="btn btn-success m-2 text-amber-50">Edit</button>
              <button className="btn bg-amber-700 text-amber-50">Delete</button></td>
          </tr>
          <tr>
            <td>3</td>
            <td>samsung note 10</td>
            <td>15000</td>
            <td>3</td>
            <td><button className="btn btn-success m-2 text-amber-50">Edit</button>
              <button className="btn bg-amber-700 text-amber-50">Delete</button></td>
          </tr>
          <tr>
            <td>4</td>
            <td>oppo A53</td>
            <td>8000</td>
            <td>4</td>
            <td><button className="btn btn-success m-2 text-amber-50">Edit</button>
              <button className="btn bg-amber-700 text-amber-50">Delete</button></td>
          </tr>
          <tr>
            <td>5</td>
            <td>iphone 17</td>
            <td>70000</td>
            <td>2</td>
            <td><button className="btn btn-success m-2 text-amber-50">Edit</button>
              <button className="btn bg-amber-700 text-amber-50">Delete</button></td>
          </tr>
        </tbody>
      </table>
    </>
  )
}
