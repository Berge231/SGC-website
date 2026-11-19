'use client';
import BookingDialog from './BookingDialog';
export default function ApartmentBookingModal(props:{isOpen:boolean;onClose:()=>void;defaultUnit?:string}){return <BookingDialog isOpen={props.isOpen} onClose={props.onClose} apartment/>;}
