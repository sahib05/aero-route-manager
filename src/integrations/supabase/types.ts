export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      airbus_airplanes: {
        Row: {
          airline_id: string
          is_neo: boolean | null
          tail_number: string
        }
        Insert: {
          airline_id: string
          is_neo?: boolean | null
          tail_number: string
        }
        Update: {
          airline_id?: string
          is_neo?: boolean | null
          tail_number?: string
        }
        Relationships: [
          {
            foreignKeyName: "airbus_airplanes_airline_id_tail_number_fkey"
            columns: ["airline_id", "tail_number"]
            isOneToOne: true
            referencedRelation: "airplanes"
            referencedColumns: ["airline_id", "tail_number"]
          },
        ]
      }
      airlines: {
        Row: {
          airline_id: string
          logo_color: string | null
          name: string
          revenue: number | null
        }
        Insert: {
          airline_id: string
          logo_color?: string | null
          name: string
          revenue?: number | null
        }
        Update: {
          airline_id?: string
          logo_color?: string | null
          name?: string
          revenue?: number | null
        }
        Relationships: []
      }
      airplanes: {
        Row: {
          airline_id: string
          manufacturer: Database["public"]["Enums"]["aircraft_manufacturer"]
          seating_capacity: number
          speed: number
          tail_number: string
        }
        Insert: {
          airline_id: string
          manufacturer: Database["public"]["Enums"]["aircraft_manufacturer"]
          seating_capacity: number
          speed: number
          tail_number: string
        }
        Update: {
          airline_id?: string
          manufacturer?: Database["public"]["Enums"]["aircraft_manufacturer"]
          seating_capacity?: number
          speed?: number
          tail_number?: string
        }
        Relationships: [
          {
            foreignKeyName: "airplanes_airline_id_fkey"
            columns: ["airline_id"]
            isOneToOne: false
            referencedRelation: "airlines"
            referencedColumns: ["airline_id"]
          },
        ]
      }
      airports: {
        Row: {
          airport_id: string
          city: string
          country: string
          latitude: number
          longitude: number
          name: string
          state: string | null
        }
        Insert: {
          airport_id: string
          city: string
          country: string
          latitude: number
          longitude: number
          name: string
          state?: string | null
        }
        Update: {
          airport_id?: string
          city?: string
          country?: string
          latitude?: number
          longitude?: number
          name?: string
          state?: string | null
        }
        Relationships: []
      }
      boeing_airplanes: {
        Row: {
          airline_id: string
          boeing_model: string
          serviced_recently: boolean | null
          tail_number: string
        }
        Insert: {
          airline_id: string
          boeing_model: string
          serviced_recently?: boolean | null
          tail_number: string
        }
        Update: {
          airline_id?: string
          boeing_model?: string
          serviced_recently?: boolean | null
          tail_number?: string
        }
        Relationships: [
          {
            foreignKeyName: "boeing_airplanes_airline_id_tail_number_fkey"
            columns: ["airline_id", "tail_number"]
            isOneToOne: true
            referencedRelation: "airplanes"
            referencedColumns: ["airline_id", "tail_number"]
          },
        ]
      }
      flight_route_legs: {
        Row: {
          leg_id: number
          route_id: string
          sequence_number: number
        }
        Insert: {
          leg_id: number
          route_id: string
          sequence_number: number
        }
        Update: {
          leg_id?: number
          route_id?: string
          sequence_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "flight_route_legs_leg_id_fkey"
            columns: ["leg_id"]
            isOneToOne: false
            referencedRelation: "legs"
            referencedColumns: ["leg_id"]
          },
          {
            foreignKeyName: "flight_route_legs_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "flight_routes"
            referencedColumns: ["route_id"]
          },
          {
            foreignKeyName: "flight_route_legs_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "route_summary"
            referencedColumns: ["route_id"]
          },
        ]
      }
      flight_routes: {
        Row: {
          route_id: string
          route_name: string
        }
        Insert: {
          route_id: string
          route_name: string
        }
        Update: {
          route_id?: string
          route_name?: string
        }
        Relationships: []
      }
      flights: {
        Row: {
          airline_id: string | null
          airplane_airline_id: string | null
          airplane_tail_number: string | null
          departure_time: string
          fare: number
          flight_id: string
          flight_number: string
          next_time: string | null
          progress_state: number | null
          route_id: string | null
          status: Database["public"]["Enums"]["flight_status"] | null
        }
        Insert: {
          airline_id?: string | null
          airplane_airline_id?: string | null
          airplane_tail_number?: string | null
          departure_time: string
          fare: number
          flight_id?: string
          flight_number: string
          next_time?: string | null
          progress_state?: number | null
          route_id?: string | null
          status?: Database["public"]["Enums"]["flight_status"] | null
        }
        Update: {
          airline_id?: string | null
          airplane_airline_id?: string | null
          airplane_tail_number?: string | null
          departure_time?: string
          fare?: number
          flight_id?: string
          flight_number?: string
          next_time?: string | null
          progress_state?: number | null
          route_id?: string | null
          status?: Database["public"]["Enums"]["flight_status"] | null
        }
        Relationships: [
          {
            foreignKeyName: "flights_airline_id_fkey"
            columns: ["airline_id"]
            isOneToOne: false
            referencedRelation: "airlines"
            referencedColumns: ["airline_id"]
          },
          {
            foreignKeyName: "flights_airplane_airline_id_airplane_tail_number_fkey"
            columns: ["airplane_airline_id", "airplane_tail_number"]
            isOneToOne: false
            referencedRelation: "airplanes"
            referencedColumns: ["airline_id", "tail_number"]
          },
          {
            foreignKeyName: "flights_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "flight_routes"
            referencedColumns: ["route_id"]
          },
          {
            foreignKeyName: "flights_route_id_fkey"
            columns: ["route_id"]
            isOneToOne: false
            referencedRelation: "route_summary"
            referencedColumns: ["route_id"]
          },
        ]
      }
      legs: {
        Row: {
          destination_airport_id: string | null
          distance: number
          leg_id: number
          origin_airport_id: string | null
        }
        Insert: {
          destination_airport_id?: string | null
          distance: number
          leg_id?: number
          origin_airport_id?: string | null
        }
        Update: {
          destination_airport_id?: string | null
          distance?: number
          leg_id?: number
          origin_airport_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "legs_destination_airport_id_fkey"
            columns: ["destination_airport_id"]
            isOneToOne: false
            referencedRelation: "airports"
            referencedColumns: ["airport_id"]
          },
          {
            foreignKeyName: "legs_destination_airport_id_fkey"
            columns: ["destination_airport_id"]
            isOneToOne: false
            referencedRelation: "flights_in_air"
            referencedColumns: ["destination_airport"]
          },
          {
            foreignKeyName: "legs_destination_airport_id_fkey"
            columns: ["destination_airport_id"]
            isOneToOne: false
            referencedRelation: "flights_in_air"
            referencedColumns: ["origin_airport"]
          },
          {
            foreignKeyName: "legs_destination_airport_id_fkey"
            columns: ["destination_airport_id"]
            isOneToOne: false
            referencedRelation: "flights_on_ground"
            referencedColumns: ["current_airport"]
          },
          {
            foreignKeyName: "legs_destination_airport_id_fkey"
            columns: ["destination_airport_id"]
            isOneToOne: false
            referencedRelation: "flights_on_ground"
            referencedColumns: ["next_destination"]
          },
          {
            foreignKeyName: "legs_destination_airport_id_fkey"
            columns: ["destination_airport_id"]
            isOneToOne: false
            referencedRelation: "people_in_air"
            referencedColumns: ["destination_airport"]
          },
          {
            foreignKeyName: "legs_destination_airport_id_fkey"
            columns: ["destination_airport_id"]
            isOneToOne: false
            referencedRelation: "people_in_air"
            referencedColumns: ["origin_airport"]
          },
          {
            foreignKeyName: "legs_origin_airport_id_fkey"
            columns: ["origin_airport_id"]
            isOneToOne: false
            referencedRelation: "airports"
            referencedColumns: ["airport_id"]
          },
          {
            foreignKeyName: "legs_origin_airport_id_fkey"
            columns: ["origin_airport_id"]
            isOneToOne: false
            referencedRelation: "flights_in_air"
            referencedColumns: ["destination_airport"]
          },
          {
            foreignKeyName: "legs_origin_airport_id_fkey"
            columns: ["origin_airport_id"]
            isOneToOne: false
            referencedRelation: "flights_in_air"
            referencedColumns: ["origin_airport"]
          },
          {
            foreignKeyName: "legs_origin_airport_id_fkey"
            columns: ["origin_airport_id"]
            isOneToOne: false
            referencedRelation: "flights_on_ground"
            referencedColumns: ["current_airport"]
          },
          {
            foreignKeyName: "legs_origin_airport_id_fkey"
            columns: ["origin_airport_id"]
            isOneToOne: false
            referencedRelation: "flights_on_ground"
            referencedColumns: ["next_destination"]
          },
          {
            foreignKeyName: "legs_origin_airport_id_fkey"
            columns: ["origin_airport_id"]
            isOneToOne: false
            referencedRelation: "people_in_air"
            referencedColumns: ["destination_airport"]
          },
          {
            foreignKeyName: "legs_origin_airport_id_fkey"
            columns: ["origin_airport_id"]
            isOneToOne: false
            referencedRelation: "people_in_air"
            referencedColumns: ["origin_airport"]
          },
        ]
      }
      passenger_bookings: {
        Row: {
          boarding_status: Database["public"]["Enums"]["boarding_status"] | null
          booking_time: string | null
          flight_id: string
          person_id: string
          ticket_cost: number
        }
        Insert: {
          boarding_status?:
            | Database["public"]["Enums"]["boarding_status"]
            | null
          booking_time?: string | null
          flight_id: string
          person_id: string
          ticket_cost: number
        }
        Update: {
          boarding_status?:
            | Database["public"]["Enums"]["boarding_status"]
            | null
          booking_time?: string | null
          flight_id?: string
          person_id?: string
          ticket_cost?: number
        }
        Relationships: [
          {
            foreignKeyName: "passenger_bookings_flight_id_fkey"
            columns: ["flight_id"]
            isOneToOne: false
            referencedRelation: "flights"
            referencedColumns: ["flight_id"]
          },
          {
            foreignKeyName: "passenger_bookings_flight_id_fkey"
            columns: ["flight_id"]
            isOneToOne: false
            referencedRelation: "flights_in_air"
            referencedColumns: ["flight_id"]
          },
          {
            foreignKeyName: "passenger_bookings_flight_id_fkey"
            columns: ["flight_id"]
            isOneToOne: false
            referencedRelation: "flights_on_ground"
            referencedColumns: ["flight_id"]
          },
          {
            foreignKeyName: "passenger_bookings_flight_id_fkey"
            columns: ["flight_id"]
            isOneToOne: false
            referencedRelation: "people_in_air"
            referencedColumns: ["flight_id"]
          },
          {
            foreignKeyName: "passenger_bookings_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "passengers"
            referencedColumns: ["person_id"]
          },
        ]
      }
      passengers: {
        Row: {
          available_funds: number | null
          frequent_flyer_miles: number | null
          person_id: string
        }
        Insert: {
          available_funds?: number | null
          frequent_flyer_miles?: number | null
          person_id: string
        }
        Update: {
          available_funds?: number | null
          frequent_flyer_miles?: number | null
          person_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "passengers_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people_in_air"
            referencedColumns: ["person_id"]
          },
          {
            foreignKeyName: "passengers_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people_on_ground"
            referencedColumns: ["person_id"]
          },
          {
            foreignKeyName: "passengers_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "persons"
            referencedColumns: ["person_id"]
          },
        ]
      }
      person_locations: {
        Row: {
          location_id: string
          location_type: Database["public"]["Enums"]["location_type"]
          person_id: string
          time_stamp: string | null
        }
        Insert: {
          location_id: string
          location_type: Database["public"]["Enums"]["location_type"]
          person_id: string
          time_stamp?: string | null
        }
        Update: {
          location_id?: string
          location_type?: Database["public"]["Enums"]["location_type"]
          person_id?: string
          time_stamp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "person_locations_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people_in_air"
            referencedColumns: ["person_id"]
          },
          {
            foreignKeyName: "person_locations_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people_on_ground"
            referencedColumns: ["person_id"]
          },
          {
            foreignKeyName: "person_locations_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "persons"
            referencedColumns: ["person_id"]
          },
        ]
      }
      persons: {
        Row: {
          first_name: string
          last_name: string | null
          person_id: string
          role: Database["public"]["Enums"]["person_role"]
        }
        Insert: {
          first_name: string
          last_name?: string | null
          person_id?: string
          role: Database["public"]["Enums"]["person_role"]
        }
        Update: {
          first_name?: string
          last_name?: string | null
          person_id?: string
          role?: Database["public"]["Enums"]["person_role"]
        }
        Relationships: []
      }
      pilot_assignments: {
        Row: {
          flight_id: string
          person_id: string
        }
        Insert: {
          flight_id: string
          person_id: string
        }
        Update: {
          flight_id?: string
          person_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pilot_assignments_flight_id_fkey"
            columns: ["flight_id"]
            isOneToOne: false
            referencedRelation: "flights"
            referencedColumns: ["flight_id"]
          },
          {
            foreignKeyName: "pilot_assignments_flight_id_fkey"
            columns: ["flight_id"]
            isOneToOne: false
            referencedRelation: "flights_in_air"
            referencedColumns: ["flight_id"]
          },
          {
            foreignKeyName: "pilot_assignments_flight_id_fkey"
            columns: ["flight_id"]
            isOneToOne: false
            referencedRelation: "flights_on_ground"
            referencedColumns: ["flight_id"]
          },
          {
            foreignKeyName: "pilot_assignments_flight_id_fkey"
            columns: ["flight_id"]
            isOneToOne: false
            referencedRelation: "people_in_air"
            referencedColumns: ["flight_id"]
          },
          {
            foreignKeyName: "pilot_assignments_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "pilots"
            referencedColumns: ["person_id"]
          },
        ]
      }
      pilot_licenses: {
        Row: {
          license_id: string
          license_type: string
          person_id: string | null
        }
        Insert: {
          license_id?: string
          license_type: string
          person_id?: string | null
        }
        Update: {
          license_id?: string
          license_type?: string
          person_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pilot_licenses_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: false
            referencedRelation: "pilots"
            referencedColumns: ["person_id"]
          },
        ]
      }
      pilots: {
        Row: {
          experience: number | null
          person_id: string
          tax_identifier: string | null
        }
        Insert: {
          experience?: number | null
          person_id: string
          tax_identifier?: string | null
        }
        Update: {
          experience?: number | null
          person_id?: string
          tax_identifier?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pilots_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people_in_air"
            referencedColumns: ["person_id"]
          },
          {
            foreignKeyName: "pilots_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "people_on_ground"
            referencedColumns: ["person_id"]
          },
          {
            foreignKeyName: "pilots_person_id_fkey"
            columns: ["person_id"]
            isOneToOne: true
            referencedRelation: "persons"
            referencedColumns: ["person_id"]
          },
        ]
      }
    }
    Views: {
      alternate_airports: {
        Row: {
          airport_codes: string | null
          airport_names: string | null
          city: string | null
          country: string | null
          num_airports: number | null
          state: string | null
        }
        Relationships: []
      }
      flights_in_air: {
        Row: {
          airline_id: string | null
          airline_name: string | null
          destination_airport: string | null
          destination_city: string | null
          expected_landing_time: string | null
          flight_id: string | null
          flight_number: string | null
          origin_airport: string | null
          origin_city: string | null
        }
        Relationships: [
          {
            foreignKeyName: "flights_airline_id_fkey"
            columns: ["airline_id"]
            isOneToOne: false
            referencedRelation: "airlines"
            referencedColumns: ["airline_id"]
          },
        ]
      }
      flights_on_ground: {
        Row: {
          airline_id: string | null
          airline_name: string | null
          current_airport: string | null
          current_city: string | null
          departure_time: string | null
          expected_takeoff_time: string | null
          flight_id: string | null
          flight_number: string | null
          next_destination: string | null
          next_destination_city: string | null
        }
        Relationships: [
          {
            foreignKeyName: "flights_airline_id_fkey"
            columns: ["airline_id"]
            isOneToOne: false
            referencedRelation: "airlines"
            referencedColumns: ["airline_id"]
          },
        ]
      }
      people_in_air: {
        Row: {
          airline_name: string | null
          destination_airport: string | null
          expected_landing_time: string | null
          first_name: string | null
          flight_id: string | null
          flight_number: string | null
          last_name: string | null
          origin_airport: string | null
          person_id: string | null
          role: Database["public"]["Enums"]["person_role"] | null
        }
        Relationships: []
      }
      people_on_ground: {
        Row: {
          airport_id: string | null
          airport_name: string | null
          city: string | null
          country: string | null
          first_name: string | null
          last_name: string | null
          person_id: string | null
          role: Database["public"]["Enums"]["person_role"] | null
          state: string | null
        }
        Relationships: []
      }
      route_summary: {
        Row: {
          num_legs: number | null
          route_id: string | null
          route_name: string | null
          route_path: string | null
          total_distance: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      add_airplane: {
        Args: {
          in_airline_id: string
          in_tail_number: string
          in_manufacturer: Database["public"]["Enums"]["aircraft_manufacturer"]
          in_speed: number
          in_seating_capacity: number
          in_boeing_model?: string
          in_serviced_recently?: boolean
          in_is_neo?: boolean
        }
        Returns: undefined
      }
      add_airport: {
        Args: {
          in_airport_id: string
          in_name: string
          in_city: string
          in_state: string
          in_country: string
          in_latitude: number
          in_longitude: number
        }
        Returns: undefined
      }
      add_person: {
        Args: {
          in_first_name: string
          in_last_name: string
          in_role: Database["public"]["Enums"]["person_role"]
          in_tax_identifier?: string
          in_experience?: number
          in_frequent_flyer_miles?: number
          in_available_funds?: number
          in_location_type?: Database["public"]["Enums"]["location_type"]
          in_location_id?: string
        }
        Returns: string
      }
      grant_or_revoke_pilot_license: {
        Args: {
          in_person_id: string
          in_license_type: string
          in_is_grant: boolean
        }
        Returns: undefined
      }
    }
    Enums: {
      aircraft_manufacturer: "Boeing" | "Airbus" | "Other"
      boarding_status: "booked" | "boarded"
      flight_status: "on_ground" | "in_flight"
      location_type: "AIRPORT" | "AIRPLANE"
      person_role: "PILOT" | "PASSENGER"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      aircraft_manufacturer: ["Boeing", "Airbus", "Other"],
      boarding_status: ["booked", "boarded"],
      flight_status: ["on_ground", "in_flight"],
      location_type: ["AIRPORT", "AIRPLANE"],
      person_role: ["PILOT", "PASSENGER"],
    },
  },
} as const
