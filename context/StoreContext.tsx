'use client';
import {createContext,useContext,useEffect,useMemo,useState} from 'react';
import type {ReactNode} from 'react';
import type {Product} from '@/data/products';
export type BagItem={productId:string;size:string;qty:number};
type Store={bag:BagItem[];wishlist:string[];addToBag:(id:string,size:string)=>void;changeQty:(id:string,size:string,delta:number)=>void;removeFromBag:(id:string,size:string)=>void;toggleWishlist:(id:string)=>void;bagCount:number};
const StoreContext=createContext<Store|null>(null);
export function StoreProvider({children}:{children:ReactNode}){
 const [bag,setBag]=useState<BagItem[]>([]),[wishlist,setWishlist]=useState<string[]>([]),[ready,setReady]=useState(false);
 useEffect(()=>{try{setBag(JSON.parse(localStorage.getItem('ds-bag')||'[]'));setWishlist(JSON.parse(localStorage.getItem('ds-wishlist')||'[]'));}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready){localStorage.setItem('ds-bag',JSON.stringify(bag));localStorage.setItem('ds-wishlist',JSON.stringify(wishlist));}},[bag,wishlist,ready]);
 const addToBag=(productId:string,size:string)=>setBag(old=>{const found=old.find(x=>x.productId===productId&&x.size===size);return found?old.map(x=>x===found?{...x,qty:x.qty+1}:x):[...old,{productId,size,qty:1}]});
 const changeQty=(id:string,size:string,delta:number)=>setBag(old=>old.map(x=>x.productId===id&&x.size===size?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0));
 const removeFromBag=(id:string,size:string)=>setBag(old=>old.filter(x=>!(x.productId===id&&x.size===size)));
 const toggleWishlist=(id:string)=>setWishlist(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 const value=useMemo(()=>({bag,wishlist,addToBag,changeQty,removeFromBag,toggleWishlist,bagCount:bag.reduce((n,x)=>n+x.qty,0)}),[bag,wishlist]);
 return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
export function useStore(){const v=useContext(StoreContext);if(!v)throw new Error('useStore must be used within StoreProvider');return v}
