// ============================================================
// Core domain types for OneTruePadelApp
// ============================================================

// --- User & Auth ---
export type UserRole = "player" | "club_owner" | "admin";

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: string;
}

export interface PlayerProfile extends User {
  role: "player";
  casualRating: number;
  proRating?: number;
  federationId?: string;
  preferredPosition: "left" | "right" | "both";
  level: "beginner" | "intermediate" | "advanced" | "pro";
  stats: PlayerStats;
  favoriteClubIds: string[];
}

export interface PlayerStats {
  matchesPlayed: number;
  matchesWon: number;
  winRate: number;
  tournamentsPlayed: number;
  tournamentsWon: number;
}

// --- Club & Courts ---
export interface Club {
  id: string;
  name: string;
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  imageUrl?: string;
  ownerId: string;
  courts: Court[];
  amenities: string[];
  contactEmail: string;
  contactPhone?: string;
}

export interface Court {
  id: string;
  clubId: string;
  name: string;
  type: "indoor" | "outdoor";
  surface: "artificial_grass" | "concrete" | "glass";
  isActive: boolean;
  pricePerHour: number;
}

// --- Bookings ---
export type BookingStatus = "confirmed" | "pending" | "cancelled";

export interface Booking {
  id: string;
  courtId: string;
  clubId: string;
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  totalPrice: number;
  players: string[];
}

// --- Matches ---
export type MatchStatus = "open" | "full" | "in_progress" | "completed" | "cancelled";

export interface Match {
  id: string;
  clubId: string;
  courtId?: string;
  bookingId?: string;
  creatorId: string;
  date: string;
  startTime: string;
  level: "beginner" | "intermediate" | "advanced" | "pro";
  status: MatchStatus;
  players: MatchPlayer[];
  isRanked: boolean;
  score?: MatchScore;
}

export interface MatchPlayer {
  userId: string;
  team: 1 | 2;
  position: "left" | "right";
}

export interface MatchScore {
  sets: { team1: number; team2: number }[];
  winner: 1 | 2;
}

// --- Tournaments ---
export type TournamentStatus = "registration" | "in_progress" | "completed";
export type TournamentFormat = "single_elimination" | "double_elimination" | "round_robin" | "group_stage";

export interface Tournament {
  id: string;
  name: string;
  clubId: string;
  organizerId: string;
  description: string;
  format: TournamentFormat;
  startDate: string;
  endDate: string;
  registrationDeadline: string;
  maxTeams: number;
  entryFee: number;
  prizePool?: string;
  status: TournamentStatus;
  isProRanked: boolean;
}

// --- Chat ---
export interface Conversation {
  id: string;
  participantIds: string[];
  lastMessage?: Message;
  updatedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  createdAt: string;
  readBy: string[];
}

// --- Friendships ---
export type FriendshipStatus = "pending" | "accepted" | "blocked";

export interface Friendship {
  id: string;
  requesterId: string;
  addresseeId: string;
  status: FriendshipStatus;
  createdAt: string;
}
