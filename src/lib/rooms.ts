import fs from 'fs';
import path from 'path';

export type RoomCategory = 'Suite' | 'Deluxe' | 'Standard';
export type RoomBadge = 'Signature' | 'Most Popular' | 'New' | '';

export interface Room {
  category: RoomCategory;
  room_name: string;
  description: string;
  price_per_night: number;
  capacity: number;
  size_sqft: number;
  badge: RoomBadge;
  image: string;
}

function parseCSV(csvContent: string): Room[] {
  const lines = csvContent.trim().split('\n');
  const headers = lines[0].split(',');

  return lines.slice(1).map((line) => {
    const values: string[] = [];
    let current = '';
    let inQuotes = false;

    // Handle CSV parsing with potential quoted fields
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim());

    const room: Record<string, string | number> = {};
    headers.forEach((header, index) => {
      room[header.trim()] = values[index] || '';
    });

    return {
      category: room.category as RoomCategory,
      room_name: String(room.room_name),
      description: String(room.description),
      price_per_night: Number(room.price_per_night),
      capacity: Number(room.capacity),
      size_sqft: Number(room.size_sqft),
      badge: (room.badge as RoomBadge) || '',
      image: String(room.image),
    };
  });
}

export function getRooms(): Room[] {
  const csvPath = path.join(process.cwd(), 'data', 'rooms.csv');
  const csvContent = fs.readFileSync(csvPath, 'utf-8');
  return parseCSV(csvContent);
}

export function getRoomsByCategory(category?: RoomCategory): Room[] {
  const rooms = getRooms();
  if (!category) return rooms;
  return rooms.filter((room) => room.category === category);
}

export function getSignatureRooms(): Room[] {
  const rooms = getRooms();
  return rooms.filter((room) => room.badge !== '').slice(0, 3);
}

export function getRoomCategories(): RoomCategory[] {
  return ['Suite', 'Deluxe', 'Standard'];
}
