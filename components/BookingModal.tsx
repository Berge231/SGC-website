'use client';
import BookingDialog from './BookingDialog';
export default function BookingModal(props:{isOpen:boolean;onClose:()=>void}){return <BookingDialog {...props}/>;}
