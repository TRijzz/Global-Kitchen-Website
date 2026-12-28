import { ProductDetail } from '../../../components/Shop';
export default async function Page({params}) { const {id}=await params; return <ProductDetail id={id}/>; }
