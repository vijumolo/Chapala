
export interface Racer {
  category: string;
  position: number | string;
  chip: string;
  plate: string;
  name: string;
  city: string;
  generalTime: string;
  diffTime: string;
}

export interface TeamMember {
  plate: number;
  name: string;
  city: string;
}

export interface Team {
  category: string;
  position: number;
  teamName: string;
  totalTime: string;
  members: TeamMember[];
  avgSpeed: string;
  diffTime: string;
}
