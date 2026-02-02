'use client';

import { useEffect, useRef, FormEvent, useState } from 'react';
import Button from './Button';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const roomOptions = [
  { value: '', label: 'Any Room' },
  { value: 'charleston-suite', label: 'The Charleston Suite' },
  { value: 'garden-suite', label: 'The Garden Suite' },
  { value: 'magnolia-room', label: 'The Magnolia Room' },
  { value: 'azalea-room', label: 'The Azalea Room' },
  { value: 'palmetto-room', label: 'The Palmetto Room' },
  { value: 'jasmine-room', label: 'The Jasmine Room' },
  { value: 'ivy-room', label: 'The Ivy Room' },
  { value: 'wisteria-room', label: 'The Wisteria Room' },
];

const guestOptions = [
  { value: '1', label: '1 Guest' },
  { value: '2', label: '2 Guests' },
  { value: '3', label: '3 Guests' },
  { value: '4', label: '4 Guests' },
];

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Focus trap
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    onClose();
    alert('Thank you! Your reservation request has been submitted.');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-linden-900/50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        tabIndex={-1}
        className={`fixed left-1/2 top-1/2 z-50 w-full max-w-[480px] -translate-x-1/2 -translate-y-1/2 transform rounded-xl bg-white p-8 shadow-2xl transition-all duration-300 ${
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-linden-400 transition-colors hover:bg-linden-50 hover:text-linden-600"
          aria-label="Close"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M5 5l10 10M5 15L15 5" />
          </svg>
        </button>

        {/* Title */}
        <h2
          id="booking-modal-title"
          className="font-display text-2xl font-semibold text-linden-800"
        >
          Reserve Your Stay
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-linden-600"
            >
              Full Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              placeholder="James Mitchell"
              className="mt-2 block h-12 w-full rounded-md border border-linden-200 px-4 text-base text-linden-800 placeholder:text-linden-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
            />
          </div>

          {/* Date Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="checkin"
                className="block text-sm font-medium text-linden-600"
              >
                Check-in
              </label>
              <input
                type="date"
                id="checkin"
                name="checkin"
                required
                className="mt-2 block h-12 w-full rounded-md border border-linden-200 px-4 text-base text-linden-800 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              />
            </div>
            <div>
              <label
                htmlFor="checkout"
                className="block text-sm font-medium text-linden-600"
              >
                Check-out
              </label>
              <input
                type="date"
                id="checkout"
                name="checkout"
                required
                className="mt-2 block h-12 w-full rounded-md border border-linden-200 px-4 text-base text-linden-800 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
              />
            </div>
          </div>

          {/* Guests and Room Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="guests"
                className="block text-sm font-medium text-linden-600"
              >
                Guests
              </label>
              <select
                id="guests"
                name="guests"
                required
                className="mt-2 block h-12 w-full appearance-none rounded-md border border-linden-200 bg-white px-4 pr-10 text-base text-linden-800 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20' fill='none' stroke='%239FB3C8' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                  backgroundPosition: 'right 12px center',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                {guestOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="room"
                className="block text-sm font-medium text-linden-600"
              >
                Room Preference
              </label>
              <select
                id="room"
                name="room"
                className="mt-2 block h-12 w-full appearance-none rounded-md border border-linden-200 bg-white px-4 pr-10 text-base text-linden-800 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20' fill='none' stroke='%239FB3C8' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                  backgroundPosition: 'right 12px center',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                {roomOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Check Availability'}
          </Button>
        </form>
      </div>
    </>
  );
}
