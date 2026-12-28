'use client';
import Experience from './Experience';
import { useEnquiry } from './Site';
export default function Home() {
  const enquire=useEnquiry();
  return <main><Experience onEnquire={enquire}/></main>;
}
