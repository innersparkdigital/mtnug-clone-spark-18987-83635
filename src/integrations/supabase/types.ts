export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      account_deletion_requests: {
        Row: {
          comments: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          phone: string | null
          reason: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          comments?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          phone?: string | null
          reason?: string | null
          status?: string
        }
        Update: {
          comments?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string | null
          reason?: string | null
          status?: string
        }
        Relationships: []
      }
      activity_logs: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_type: string
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type: string
          id?: string
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      ad_sales_leads: {
        Row: {
          booking_type: string | null
          created_at: string
          email: string | null
          expected_value_ugx: number
          exported_at: string | null
          gbraid: string | null
          gclid: string | null
          id: string
          landing_path: string | null
          lead_reference: string
          name: string | null
          paid_amount_ugx: number | null
          paid_at: string | null
          phone: string | null
          session_format: string | null
          source_client_id: string | null
          status: string
          updated_at: string
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          wbraid: string | null
        }
        ComputedFields: never
        Insert: {
          booking_type?: string | null
          created_at?: string
          email?: string | null
          expected_value_ugx?: number
          exported_at?: string | null
          gbraid?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          lead_reference: string
          name?: string | null
          paid_amount_ugx?: number | null
          paid_at?: string | null
          phone?: string | null
          session_format?: string | null
          source_client_id?: string | null
          status?: string
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          wbraid?: string | null
        }
        Update: {
          booking_type?: string | null
          created_at?: string
          email?: string | null
          expected_value_ugx?: number
          exported_at?: string | null
          gbraid?: string | null
          gclid?: string | null
          id?: string
          landing_path?: string | null
          lead_reference?: string
          name?: string | null
          paid_amount_ugx?: number | null
          paid_at?: string | null
          phone?: string | null
          session_format?: string | null
          source_client_id?: string | null
          status?: string
          updated_at?: string
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          wbraid?: string | null
        }
        Relationships: []
      }
      admin_clients: {
        Row: {
          address: string | null
          company_name: string
          contact_person: string | null
          created_at: string
          created_by: string | null
          email: string | null
          id: string
          notes: string | null
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          company_name: string
          contact_person?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          company_name?: string
          contact_person?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      admin_page_permissions: {
        Row: {
          granted_at: string
          granted_by: string | null
          id: string
          page_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          granted_at?: string
          granted_by?: string | null
          id?: string
          page_key: string
          user_id: string
        }
        Update: {
          granted_at?: string
          granted_by?: string | null
          id?: string
          page_key?: string
          user_id?: string
        }
        Relationships: []
      }
      amani_event_counts: {
        Row: {
          count: number
          day: string
          event_type: string
          org_key: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          day?: string
          event_type: string
          org_key: string
        }
        Update: {
          count?: number
          day?: string
          event_type?: string
          org_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "amani_event_counts_org_key_fkey"
            columns: ["org_key"]
            isOneToOne: false
            referencedRelation: "amani_partners"
            referencedColumns: ["org_key"]
          },
        ]
      }
      amani_partners: {
        Row: {
          active: boolean
          created_at: string
          name: string
          org_key: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          name: string
          org_key: string
        }
        Update: {
          active?: boolean
          created_at?: string
          name?: string
          org_key?: string
        }
        Relationships: []
      }
      assessment_emails: {
        Row: {
          consent_given: boolean
          created_at: string
          device_type: string | null
          email: string
          id: string
          score: number | null
          session_id: string
          severity_level: string | null
          source: string | null
          test_type: string
        }
        ComputedFields: never
        Insert: {
          consent_given?: boolean
          created_at?: string
          device_type?: string | null
          email: string
          id?: string
          score?: number | null
          session_id: string
          severity_level?: string | null
          source?: string | null
          test_type: string
        }
        Update: {
          consent_given?: boolean
          created_at?: string
          device_type?: string | null
          email?: string
          id?: string
          score?: number | null
          session_id?: string
          severity_level?: string | null
          source?: string | null
          test_type?: string
        }
        Relationships: []
      }
      assessment_sessions: {
        Row: {
          abandoned_at: string | null
          completed_at: string | null
          created_at: string
          device_type: string | null
          id: string
          last_question_reached: number | null
          max_score: number | null
          referrer: string | null
          score: number | null
          session_id: string
          severity_level: string | null
          source: string | null
          started_at: string
          test_type: string
          total_questions: number
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          abandoned_at?: string | null
          completed_at?: string | null
          created_at?: string
          device_type?: string | null
          id?: string
          last_question_reached?: number | null
          max_score?: number | null
          referrer?: string | null
          score?: number | null
          session_id: string
          severity_level?: string | null
          source?: string | null
          started_at?: string
          test_type: string
          total_questions: number
          user_agent?: string | null
        }
        Update: {
          abandoned_at?: string | null
          completed_at?: string | null
          created_at?: string
          device_type?: string | null
          id?: string
          last_question_reached?: number | null
          max_score?: number | null
          referrer?: string | null
          score?: number | null
          session_id?: string
          severity_level?: string | null
          source?: string | null
          started_at?: string
          test_type?: string
          total_questions?: number
          user_agent?: string | null
        }
        Relationships: []
      }
      assignment_schedules: {
        Row: {
          assignment_tool_id: string
          client_id: string
          created_at: string
          days_of_week: number[]
          end_date: string | null
          frequency: string
          id: string
          start_date: string
          time_of_day: string | null
          timezone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assignment_tool_id: string
          client_id: string
          created_at?: string
          days_of_week?: number[]
          end_date?: string | null
          frequency: string
          id?: string
          start_date?: string
          time_of_day?: string | null
          timezone?: string
          updated_at?: string
        }
        Update: {
          assignment_tool_id?: string
          client_id?: string
          created_at?: string
          days_of_week?: number[]
          end_date?: string | null
          frequency?: string
          id?: string
          start_date?: string
          time_of_day?: string | null
          timezone?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_schedules_assignment_tool_id_fkey"
            columns: ["assignment_tool_id"]
            isOneToOne: false
            referencedRelation: "assignment_tools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignment_schedules_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      assignment_tools: {
        Row: {
          assignment_id: string
          config: NonNullable<Json>
          created_at: string
          due_date: string | null
          id: string
          status: string
          therapist_note: string | null
          title: string | null
          tool_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assignment_id: string
          config?: NonNullable<Json>
          created_at?: string
          due_date?: string | null
          id?: string
          status?: string
          therapist_note?: string | null
          title?: string | null
          tool_key: string
          updated_at?: string
        }
        Update: {
          assignment_id?: string
          config?: NonNullable<Json>
          created_at?: string
          due_date?: string | null
          id?: string
          status?: string
          therapist_note?: string | null
          title?: string | null
          tool_key?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignment_tools_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "client_assignments"
            referencedColumns: ["id"]
          },
        ]
      }
      backlinks: {
        Row: {
          acquired_date: string | null
          anchor_text: string | null
          category: string | null
          contact_email: string | null
          contact_name: string | null
          created_at: string
          created_by: string | null
          domain_authority: number | null
          id: string
          is_live: boolean
          last_checked_at: string | null
          link_type: string
          notes: string | null
          outreach_date: string | null
          source_domain: string
          source_url: string
          status: string
          target_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acquired_date?: string | null
          anchor_text?: string | null
          category?: string | null
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          created_by?: string | null
          domain_authority?: number | null
          id?: string
          is_live?: boolean
          last_checked_at?: string | null
          link_type?: string
          notes?: string | null
          outreach_date?: string | null
          source_domain: string
          source_url: string
          status?: string
          target_url: string
          updated_at?: string
        }
        Update: {
          acquired_date?: string | null
          anchor_text?: string | null
          category?: string | null
          contact_email?: string | null
          contact_name?: string | null
          created_at?: string
          created_by?: string | null
          domain_authority?: number | null
          id?: string
          is_live?: boolean
          last_checked_at?: string | null
          link_type?: string
          notes?: string | null
          outreach_date?: string | null
          source_domain?: string
          source_url?: string
          status?: string
          target_url?: string
          updated_at?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string | null
          canonical_url: string | null
          category: string | null
          content: string
          created_at: string
          created_by: string | null
          excerpt: string | null
          faqs: NonNullable<Json>
          hero_image_url: string | null
          id: string
          last_updated_at: string | null
          meta_description: string | null
          meta_keywords: string | null
          meta_title: string | null
          og_description: string | null
          og_image_url: string | null
          og_title: string | null
          published_at: string | null
          read_time: string | null
          redirect_from_slug: string | null
          related_service_url: string | null
          scheduled_for: string | null
          schema_type: string
          slug: string
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          canonical_url?: string | null
          category?: string | null
          content?: string
          created_at?: string
          created_by?: string | null
          excerpt?: string | null
          faqs?: NonNullable<Json>
          hero_image_url?: string | null
          id?: string
          last_updated_at?: string | null
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          og_description?: string | null
          og_image_url?: string | null
          og_title?: string | null
          published_at?: string | null
          read_time?: string | null
          redirect_from_slug?: string | null
          related_service_url?: string | null
          scheduled_for?: string | null
          schema_type?: string
          slug: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          author?: string | null
          canonical_url?: string | null
          category?: string | null
          content?: string
          created_at?: string
          created_by?: string | null
          excerpt?: string | null
          faqs?: NonNullable<Json>
          hero_image_url?: string | null
          id?: string
          last_updated_at?: string | null
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          og_description?: string | null
          og_image_url?: string | null
          og_title?: string | null
          published_at?: string | null
          read_time?: string | null
          redirect_from_slug?: string | null
          related_service_url?: string | null
          scheduled_for?: string | null
          schema_type?: string
          slug?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      callback_requests: {
        Row: {
          created_at: string
          device_type: string | null
          full_name: string
          id: string
          phone_number: string
          session_id: string | null
          source: string | null
          status: string | null
          wellbeing_percentage: number
          wellbeing_score: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_type?: string | null
          full_name: string
          id?: string
          phone_number: string
          session_id?: string | null
          source?: string | null
          status?: string | null
          wellbeing_percentage: number
          wellbeing_score: number
        }
        Update: {
          created_at?: string
          device_type?: string | null
          full_name?: string
          id?: string
          phone_number?: string
          session_id?: string | null
          source?: string | null
          status?: string | null
          wellbeing_percentage?: number
          wellbeing_score?: number
        }
        Relationships: []
      }
      campaign_faq_events: {
        Row: {
          company_id: string | null
          created_at: string
          event_type: string
          id: string
          item_index: number | null
          language: string | null
          session_id: string
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          created_at?: string
          event_type: string
          id?: string
          item_index?: number | null
          language?: string | null
          session_id: string
        }
        Update: {
          company_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          item_index?: number | null
          language?: string | null
          session_id?: string
        }
        Relationships: []
      }
      career_applications: {
        Row: {
          country: string
          cover_letter: string
          created_at: string
          email: string
          experience_years: number
          full_name: string
          id: string
          linkedin_url: string | null
          phone: string
          position: string
          resume_url: string | null
          specialization: string | null
        }
        ComputedFields: never
        Insert: {
          country?: string
          cover_letter: string
          created_at?: string
          email: string
          experience_years: number
          full_name: string
          id?: string
          linkedin_url?: string | null
          phone: string
          position: string
          resume_url?: string | null
          specialization?: string | null
        }
        Update: {
          country?: string
          cover_letter?: string
          created_at?: string
          email?: string
          experience_years?: number
          full_name?: string
          id?: string
          linkedin_url?: string | null
          phone?: string
          position?: string
          resume_url?: string | null
          specialization?: string | null
        }
        Relationships: []
      }
      chat_events: {
        Row: {
          created_at: string
          event_type: string
          id: string
          metadata: Json | null
          session_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          metadata?: Json | null
          session_id?: string | null
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          metadata?: Json | null
          session_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_events_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_leads: {
        Row: {
          anonymous_id: string | null
          created_at: string
          delivered_at: string | null
          delivery_attempts: number
          delivery_error: string | null
          delivery_status: string
          email: string | null
          handled_at: string | null
          handled_by: string | null
          id: string
          intent: string | null
          last_attempt_at: string | null
          message: string | null
          name: string | null
          notes: string | null
          phone: string | null
          remind_at: string | null
          session_id: string | null
          source_path: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anonymous_id?: string | null
          created_at?: string
          delivered_at?: string | null
          delivery_attempts?: number
          delivery_error?: string | null
          delivery_status?: string
          email?: string | null
          handled_at?: string | null
          handled_by?: string | null
          id?: string
          intent?: string | null
          last_attempt_at?: string | null
          message?: string | null
          name?: string | null
          notes?: string | null
          phone?: string | null
          remind_at?: string | null
          session_id?: string | null
          source_path?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          anonymous_id?: string | null
          created_at?: string
          delivered_at?: string | null
          delivery_attempts?: number
          delivery_error?: string | null
          delivery_status?: string
          email?: string | null
          handled_at?: string | null
          handled_by?: string | null
          id?: string
          intent?: string | null
          last_attempt_at?: string | null
          message?: string | null
          name?: string | null
          notes?: string | null
          phone?: string | null
          remind_at?: string | null
          session_id?: string | null
          source_path?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_leads_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          flagged: boolean
          id: string
          role: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          flagged?: boolean
          id?: string
          role: string
          session_id: string
        }
        Update: {
          content?: string
          created_at?: string
          flagged?: boolean
          id?: string
          role?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_sessions: {
        Row: {
          anonymous_id: string
          booked_outcome: string | null
          created_at: string
          escalated: boolean
          high_risk_triggered: boolean
          id: string
          message_count: number
          page_context: string | null
          pricing_response: string | null
          qualification: Json | null
          review_notes: string | null
          review_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          source_path: string | null
          summary: string | null
          summary_updated_at: string | null
          tags: string[] | null
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          anonymous_id: string
          booked_outcome?: string | null
          created_at?: string
          escalated?: boolean
          high_risk_triggered?: boolean
          id?: string
          message_count?: number
          page_context?: string | null
          pricing_response?: string | null
          qualification?: Json | null
          review_notes?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_path?: string | null
          summary?: string | null
          summary_updated_at?: string | null
          tags?: string[] | null
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          anonymous_id?: string
          booked_outcome?: string | null
          created_at?: string
          escalated?: boolean
          high_risk_triggered?: boolean
          id?: string
          message_count?: number
          page_context?: string | null
          pricing_response?: string | null
          qualification?: Json | null
          review_notes?: string | null
          review_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_path?: string | null
          summary?: string | null
          summary_updated_at?: string | null
          tags?: string[] | null
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      client_assignments: {
        Row: {
          client_id: string
          created_at: string
          id: string
          is_active: boolean
          personal_note: string | null
          therapist_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          personal_note?: string | null
          therapist_id: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          personal_note?: string | null
          therapist_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_assignments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_assignments_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapist_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      client_login_attempts: {
        Row: {
          attempted_at: string
          id: string
          key_hash: string
          success: boolean
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          id?: string
          key_hash: string
          success: boolean
        }
        Update: {
          attempted_at?: string
          id?: string
          key_hash?: string
          success?: boolean
        }
        Relationships: []
      }
      client_portal_invites: {
        Row: {
          client_id: string
          created_at: string
          expires_at: string
          id: string
          issued_by: string
          revoked_at: string | null
          token_hash: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          expires_at: string
          id?: string
          issued_by: string
          revoked_at?: string | null
          token_hash: string
          used_at?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          issued_by?: string
          revoked_at?: string | null
          token_hash?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_portal_invites_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_portal_sessions: {
        Row: {
          client_id: string
          created_at: string
          expires_at: string
          id: string
          last_seen_at: string
          purpose: string
          reset_request_id: string | null
          revoked_at: string | null
          revoked_reason: string | null
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          expires_at: string
          id?: string
          last_seen_at?: string
          purpose?: string
          reset_request_id?: string | null
          revoked_at?: string | null
          revoked_reason?: string | null
          token_hash: string
        }
        Update: {
          client_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          last_seen_at?: string
          purpose?: string
          reset_request_id?: string | null
          revoked_at?: string | null
          revoked_reason?: string | null
          token_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_portal_sessions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_referral_events: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          referred_client_id: string | null
          referred_name: string | null
          referred_phone: string | null
          referrer_client_id: string
          reward_amount_ugx: number | null
          reward_percent: number
          rewarded_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          referred_client_id?: string | null
          referred_name?: string | null
          referred_phone?: string | null
          referrer_client_id: string
          reward_amount_ugx?: number | null
          reward_percent?: number
          rewarded_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          referred_client_id?: string | null
          referred_name?: string | null
          referred_phone?: string | null
          referrer_client_id?: string
          reward_amount_ugx?: number | null
          reward_percent?: number
          rewarded_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_referral_events_referred_client_id_fkey"
            columns: ["referred_client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_referral_events_referrer_client_id_fkey"
            columns: ["referrer_client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_reminder_log: {
        Row: {
          assignment_tool_id: string | null
          client_id: string
          id: string
          kind: string
          sent_at: string
          sent_for_date: string
        }
        ComputedFields: never
        Insert: {
          assignment_tool_id?: string | null
          client_id: string
          id?: string
          kind: string
          sent_at?: string
          sent_for_date: string
        }
        Update: {
          assignment_tool_id?: string | null
          client_id?: string
          id?: string
          kind?: string
          sent_at?: string
          sent_for_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_reminder_log_assignment_tool_id_fkey"
            columns: ["assignment_tool_id"]
            isOneToOne: false
            referencedRelation: "assignment_tools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_reminder_log_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_claim_items: {
        Row: {
          amount: number
          claim_id: string
          created_at: string
          id: string
          referral_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          claim_id: string
          created_at?: string
          id?: string
          referral_id: string
        }
        Update: {
          amount?: number
          claim_id?: string
          created_at?: string
          id?: string
          referral_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_claim_items_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "commission_claims"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_claim_items_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: true
            referencedRelation: "doctor_referrals"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_claims: {
        Row: {
          admin_notes: string | null
          amount: number
          created_at: string
          doctor_id: string
          doctor_name: string
          doctor_phone: string
          id: string
          paid_at: string | null
          payout_details: string | null
          payout_method: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount: number
          created_at?: string
          doctor_id: string
          doctor_name: string
          doctor_phone: string
          id?: string
          paid_at?: string | null
          payout_details?: string | null
          payout_method?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          created_at?: string
          doctor_id?: string
          doctor_name?: string
          doctor_phone?: string
          id?: string
          paid_at?: string | null
          payout_details?: string | null
          payout_method?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_claims_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          subject: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          subject?: string
        }
        Relationships: []
      }
      corporate_companies: {
        Row: {
          campaign_close_date: string | null
          campaign_headline: string | null
          campaign_subtext: string | null
          contact_email: string | null
          contact_person: string | null
          contact_phone: string | null
          context_notes: string | null
          country: string | null
          created_at: string
          created_by: string | null
          employee_count: number | null
          id: string
          incentive_amount_ugx: number
          industry: string | null
          languages_enabled: string[]
          location: string | null
          logo_url: string | null
          mode: string
          name: string
          slug: string | null
          slug_locked: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_close_date?: string | null
          campaign_headline?: string | null
          campaign_subtext?: string | null
          contact_email?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          context_notes?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          employee_count?: number | null
          id?: string
          incentive_amount_ugx?: number
          industry?: string | null
          languages_enabled?: string[]
          location?: string | null
          logo_url?: string | null
          mode?: string
          name: string
          slug?: string | null
          slug_locked?: boolean
          updated_at?: string
        }
        Update: {
          campaign_close_date?: string | null
          campaign_headline?: string | null
          campaign_subtext?: string | null
          contact_email?: string | null
          contact_person?: string | null
          contact_phone?: string | null
          context_notes?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          employee_count?: number | null
          id?: string
          incentive_amount_ugx?: number
          industry?: string | null
          languages_enabled?: string[]
          location?: string | null
          logo_url?: string | null
          mode?: string
          name?: string
          slug?: string | null
          slug_locked?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      corporate_crisis_alerts: {
        Row: {
          alert_code: string | null
          assigned_to: string | null
          company_id: string
          created_at: string
          employee_id: string
          id: string
          level: number
          notes: string | null
          outreach_attempts: NonNullable<Json>
          resolved_at: string | null
          resolved_by: string | null
          screening_id: string | null
          sla_deadline: string | null
          status: string
          triggers: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alert_code?: string | null
          assigned_to?: string | null
          company_id: string
          created_at?: string
          employee_id: string
          id?: string
          level: number
          notes?: string | null
          outreach_attempts?: NonNullable<Json>
          resolved_at?: string | null
          resolved_by?: string | null
          screening_id?: string | null
          sla_deadline?: string | null
          status?: string
          triggers?: string[]
          updated_at?: string
        }
        Update: {
          alert_code?: string | null
          assigned_to?: string | null
          company_id?: string
          created_at?: string
          employee_id?: string
          id?: string
          level?: number
          notes?: string | null
          outreach_attempts?: NonNullable<Json>
          resolved_at?: string | null
          resolved_by?: string | null
          screening_id?: string | null
          sla_deadline?: string | null
          status?: string
          triggers?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      corporate_employees: {
        Row: {
          access_code: string
          company_id: string
          created_at: string
          department: string | null
          email: string
          employee_code: string | null
          gender: string | null
          id: string
          invitation_sent: boolean
          invitation_sent_at: string | null
          is_active: boolean
          name: string
          phone: string | null
          screening_completed: boolean
          secure_token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_code?: string
          company_id: string
          created_at?: string
          department?: string | null
          email: string
          employee_code?: string | null
          gender?: string | null
          id?: string
          invitation_sent?: boolean
          invitation_sent_at?: string | null
          is_active?: boolean
          name: string
          phone?: string | null
          screening_completed?: boolean
          secure_token?: string
          updated_at?: string
        }
        Update: {
          access_code?: string
          company_id?: string
          created_at?: string
          department?: string | null
          email?: string
          employee_code?: string | null
          gender?: string | null
          id?: string
          invitation_sent?: boolean
          invitation_sent_at?: string | null
          is_active?: boolean
          name?: string
          phone?: string | null
          screening_completed?: boolean
          secure_token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "corporate_employees_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "corporate_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      corporate_hr_admins: {
        Row: {
          company_id: string
          consent_accepted_at: string | null
          consent_version: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          is_active: boolean
          must_change_password: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          consent_accepted_at?: string | null
          consent_version?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          is_active?: boolean
          must_change_password?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          company_id?: string
          consent_accepted_at?: string | null
          consent_version?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean
          must_change_password?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "corporate_hr_admins_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "corporate_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      corporate_hr_service_requests: {
        Row: {
          admin_id: string | null
          company_id: string
          created_at: string
          id: string
          message: string
          request_type: string
          service_code: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          company_id: string
          created_at?: string
          id?: string
          message: string
          request_type: string
          service_code?: string | null
          status?: string
        }
        Update: {
          admin_id?: string | null
          company_id?: string
          created_at?: string
          id?: string
          message?: string
          request_type?: string
          service_code?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "corporate_hr_service_requests_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "corporate_hr_admins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "corporate_hr_service_requests_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "corporate_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      corporate_reports: {
        Row: {
          business_impact: Json | null
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          observations: string | null
          period_label: string | null
          recommended_service_ids: string[]
          sections: NonNullable<Json>
          sent_at: string | null
          sent_to_email: string | null
          service_notes: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_impact?: Json | null
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          observations?: string | null
          period_label?: string | null
          recommended_service_ids?: string[]
          sections?: NonNullable<Json>
          sent_at?: string | null
          sent_to_email?: string | null
          service_notes?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          business_impact?: Json | null
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          observations?: string | null
          period_label?: string | null
          recommended_service_ids?: string[]
          sections?: NonNullable<Json>
          sent_at?: string | null
          sent_to_email?: string | null
          service_notes?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      corporate_screening_bookings: {
        Row: {
          company_name: string
          contact_email: string
          contact_name: string
          contact_phone: string | null
          created_at: string
          employee_count: number | null
          id: string
          notes: string | null
          preferred_date: string | null
          preferred_format: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_name: string
          contact_email: string
          contact_name: string
          contact_phone?: string | null
          created_at?: string
          employee_count?: number | null
          id?: string
          notes?: string | null
          preferred_date?: string | null
          preferred_format?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          company_name?: string
          contact_email?: string
          contact_name?: string
          contact_phone?: string | null
          created_at?: string
          employee_count?: number | null
          id?: string
          notes?: string | null
          preferred_date?: string | null
          preferred_format?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      corporate_screenings: {
        Row: {
          company_id: string
          completed_at: string
          created_at: string
          crisis_alert_level: number | null
          employee_id: string
          id: string
          per_question: NonNullable<Json>
          risk_category: string | null
          total_score: number
          triggered_clusters: string[]
          triggered_flags: string[]
          wellbeing_category: string
          who5_percentage: number
          who5_score: number
          workplace_responses: Json | null
        }
        ComputedFields: never
        Insert: {
          company_id: string
          completed_at?: string
          created_at?: string
          crisis_alert_level?: number | null
          employee_id: string
          id?: string
          per_question?: NonNullable<Json>
          risk_category?: string | null
          total_score?: number
          triggered_clusters?: string[]
          triggered_flags?: string[]
          wellbeing_category?: string
          who5_percentage?: number
          who5_score?: number
          workplace_responses?: Json | null
        }
        Update: {
          company_id?: string
          completed_at?: string
          created_at?: string
          crisis_alert_level?: number | null
          employee_id?: string
          id?: string
          per_question?: NonNullable<Json>
          risk_category?: string | null
          total_score?: number
          triggered_clusters?: string[]
          triggered_flags?: string[]
          wellbeing_category?: string
          who5_percentage?: number
          who5_score?: number
          workplace_responses?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "corporate_screenings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "corporate_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "corporate_screenings_employee_id_fkey"
            columns: ["employee_id"]
            isOneToOne: false
            referencedRelation: "corporate_employees"
            referencedColumns: ["id"]
          },
        ]
      }
      corporate_service_catalog: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          per_employee_price: number | null
          physical_price: number | null
          sort_order: number
          unit_label: string | null
          updated_at: string
          virtual_price: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          per_employee_price?: number | null
          physical_price?: number | null
          sort_order?: number
          unit_label?: string | null
          updated_at?: string
          virtual_price?: number | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          per_employee_price?: number | null
          physical_price?: number | null
          sort_order?: number
          unit_label?: string | null
          updated_at?: string
          virtual_price?: number | null
        }
        Relationships: []
      }
      corporate_service_interests: {
        Row: {
          clicked_at: string
          company_id: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          id: string
          ip_address: string | null
          message: string | null
          preferred_mode: string | null
          report_id: string | null
          service_id: string | null
          service_name_snapshot: string | null
          submitted: boolean
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string
          company_id?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          id?: string
          ip_address?: string | null
          message?: string | null
          preferred_mode?: string | null
          report_id?: string | null
          service_id?: string | null
          service_name_snapshot?: string | null
          submitted?: boolean
          user_agent?: string | null
        }
        Update: {
          clicked_at?: string
          company_id?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          id?: string
          ip_address?: string | null
          message?: string | null
          preferred_mode?: string | null
          report_id?: string | null
          service_id?: string | null
          service_name_snapshot?: string | null
          submitted?: boolean
          user_agent?: string | null
        }
        Relationships: []
      }
      corporate_trainings: {
        Row: {
          attendees_count: number | null
          company_id: string
          completed_at: string | null
          created_at: string
          id: string
          module_code: string | null
          notes: string | null
          scheduled_at: string | null
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          attendees_count?: number | null
          company_id: string
          completed_at?: string | null
          created_at?: string
          id?: string
          module_code?: string | null
          notes?: string | null
          scheduled_at?: string | null
          status?: string
          title: string
        }
        Update: {
          attendees_count?: number | null
          company_id?: string
          completed_at?: string | null
          created_at?: string
          id?: string
          module_code?: string | null
          notes?: string | null
          scheduled_at?: string | null
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "corporate_trainings_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "corporate_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      course_enrollments: {
        Row: {
          completed_at: string | null
          course_id: string
          enrolled_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          course_id: string
          enrolled_at?: string
          id?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          course_id?: string
          enrolled_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      doctor_referrals: {
        Row: {
          admin_notes: string | null
          commission_amount: number | null
          commission_rate: number
          commission_status: string
          concern: string | null
          consent_confirmed: boolean
          created_at: string
          doctor_email: string | null
          doctor_id: string
          doctor_name: string
          doctor_phone: string
          id: string
          location: string | null
          patient_name: string
          patient_phone: string
          payment_amount: number | null
          payment_status: string
          preferred_mode: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          commission_amount?: number | null
          commission_rate?: number
          commission_status?: string
          concern?: string | null
          consent_confirmed?: boolean
          created_at?: string
          doctor_email?: string | null
          doctor_id: string
          doctor_name: string
          doctor_phone: string
          id?: string
          location?: string | null
          patient_name: string
          patient_phone: string
          payment_amount?: number | null
          payment_status?: string
          preferred_mode?: string
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          commission_amount?: number | null
          commission_rate?: number
          commission_status?: string
          concern?: string | null
          consent_confirmed?: boolean
          created_at?: string
          doctor_email?: string | null
          doctor_id?: string
          doctor_name?: string
          doctor_phone?: string
          id?: string
          location?: string | null
          patient_name?: string
          patient_phone?: string
          payment_amount?: number | null
          payment_status?: string
          preferred_mode?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "doctor_referrals_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctors: {
        Row: {
          created_at: string
          credentials_email_error: string | null
          credentials_email_sent_at: string | null
          credentials_email_status: string
          deactivated_at: string | null
          deactivated_reason: string | null
          email: string
          facility: string | null
          full_name: string
          id: string
          is_active: boolean
          location: string | null
          phone: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credentials_email_error?: string | null
          credentials_email_sent_at?: string | null
          credentials_email_status?: string
          deactivated_at?: string | null
          deactivated_reason?: string | null
          email: string
          facility?: string | null
          full_name: string
          id?: string
          is_active?: boolean
          location?: string | null
          phone: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          credentials_email_error?: string | null
          credentials_email_sent_at?: string | null
          credentials_email_status?: string
          deactivated_at?: string | null
          deactivated_reason?: string | null
          email?: string
          facility?: string | null
          full_name?: string
          id?: string
          is_active?: boolean
          location?: string | null
          phone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      events: {
        Row: {
          body: string | null
          created_at: string
          created_by: string | null
          event_date: string | null
          gallery: string[] | null
          hero_image_url: string | null
          id: string
          published_at: string | null
          slug: string
          status: string
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          created_by?: string | null
          event_date?: string | null
          gallery?: string[] | null
          hero_image_url?: string | null
          id?: string
          published_at?: string | null
          slug: string
          status?: string
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          body?: string | null
          created_at?: string
          created_by?: string | null
          event_date?: string | null
          gallery?: string[] | null
          hero_image_url?: string | null
          id?: string
          published_at?: string | null
          slug?: string
          status?: string
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount: number
          category: string
          created_at: string
          custom_category: string | null
          description: string
          expense_date: string
          id: string
          is_tax_deductible: boolean
          linked_income_id: string | null
          recorded_by: string | null
          tax_code_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string
          created_at?: string
          custom_category?: string | null
          description: string
          expense_date?: string
          id?: string
          is_tax_deductible?: boolean
          linked_income_id?: string | null
          recorded_by?: string | null
          tax_code_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          custom_category?: string | null
          description?: string
          expense_date?: string
          id?: string
          is_tax_deductible?: boolean
          linked_income_id?: string | null
          recorded_by?: string | null
          tax_code_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_linked_income_id_fkey"
            columns: ["linked_income_id"]
            isOneToOne: false
            referencedRelation: "income_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_tax_code_id_fkey"
            columns: ["tax_code_id"]
            isOneToOne: false
            referencedRelation: "tax_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_snapshots: {
        Row: {
          cash_balance: number
          created_at: string
          created_by: string | null
          id: string
          label: string
          notes: string | null
          receivables: number
          retained_earnings: number
          snapshot_date: string
          total_assets: number
          total_equity: number
          total_liabilities: number
        }
        ComputedFields: never
        Insert: {
          cash_balance?: number
          created_at?: string
          created_by?: string | null
          id?: string
          label: string
          notes?: string | null
          receivables?: number
          retained_earnings?: number
          snapshot_date?: string
          total_assets?: number
          total_equity?: number
          total_liabilities?: number
        }
        Update: {
          cash_balance?: number
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          notes?: string | null
          receivables?: number
          retained_earnings?: number
          snapshot_date?: string
          total_assets?: number
          total_equity?: number
          total_liabilities?: number
        }
        Relationships: []
      }
      income_entries: {
        Row: {
          amount: number
          client_name: string | null
          created_at: string
          custom_service: string | null
          id: string
          income_date: string
          invoice_id: string | null
          is_taxable: boolean
          linked_expense_total: number
          net_amount: number
          notes: string | null
          payment_id: string | null
          payment_method: string | null
          recorded_by: string | null
          reference: string | null
          service_type: string
          source: string
          tax_code_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          client_name?: string | null
          created_at?: string
          custom_service?: string | null
          id?: string
          income_date?: string
          invoice_id?: string | null
          is_taxable?: boolean
          linked_expense_total?: number
          net_amount?: number
          notes?: string | null
          payment_id?: string | null
          payment_method?: string | null
          recorded_by?: string | null
          reference?: string | null
          service_type?: string
          source?: string
          tax_code_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          client_name?: string | null
          created_at?: string
          custom_service?: string | null
          id?: string
          income_date?: string
          invoice_id?: string | null
          is_taxable?: boolean
          linked_expense_total?: number
          net_amount?: number
          notes?: string | null
          payment_id?: string | null
          payment_method?: string | null
          recorded_by?: string | null
          reference?: string | null
          service_type?: string
          source?: string
          tax_code_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "income_entries_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "income_entries_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "income_entries_tax_code_id_fkey"
            columns: ["tax_code_id"]
            isOneToOne: false
            referencedRelation: "tax_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          created_at: string
          description: string
          id: string
          invoice_id: string
          quantity: number
          service_type: string
          total: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          invoice_id: string
          quantity?: number
          service_type?: string
          total?: number
          unit_price?: number
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          invoice_id?: string
          quantity?: number
          service_type?: string
          total?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          amount_paid: number
          balance_due: number
          client_id: string | null
          created_at: string
          created_by: string | null
          due_date: string
          id: string
          invoice_number: string
          issue_date: string
          notes: string | null
          payment_instructions: string | null
          status: string
          subtotal: number
          tax_amount: number
          tax_rate: number
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_paid?: number
          balance_due?: number
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string
          id?: string
          invoice_number: string
          issue_date?: string
          notes?: string | null
          payment_instructions?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number
          tax_rate?: number
          total_amount?: number
          updated_at?: string
        }
        Update: {
          amount_paid?: number
          balance_due?: number
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string
          id?: string
          invoice_number?: string
          issue_date?: string
          notes?: string | null
          payment_instructions?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number
          tax_rate?: number
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "admin_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      kenya_page_visits: {
        Row: {
          created_at: string
          device_type: string | null
          id: string
          path: string | null
          referrer: string | null
          session_id: string | null
          source: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_type?: string | null
          id?: string
          path?: string | null
          referrer?: string | null
          session_id?: string | null
          source?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          device_type?: string | null
          id?: string
          path?: string | null
          referrer?: string | null
          session_id?: string | null
          source?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          completed: boolean | null
          completed_at: string | null
          course_id: string
          created_at: string
          id: string
          last_slide: number | null
          lesson_id: string
          module_id: string
          quiz_score: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean | null
          completed_at?: string | null
          course_id: string
          created_at?: string
          id?: string
          last_slide?: number | null
          lesson_id: string
          module_id: string
          quiz_score?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean | null
          completed_at?: string | null
          course_id?: string
          created_at?: string
          id?: string
          last_slide?: number | null
          lesson_id?: string
          module_id?: string
          quiz_score?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      manual_password_reset_requests: {
        Row: {
          account_id: string
          account_type: string
          admin_notification_error: string | null
          admin_notified_at: string | null
          completed_at: string | null
          consumed_at: string | null
          created_at: string
          expires_at: string | null
          id: string
          identifier_masked: string
          requested_at: string
          revealed_at: string | null
          revealed_by: string | null
          status: string
          temp_secret_hash: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_id: string
          account_type: string
          admin_notification_error?: string | null
          admin_notified_at?: string | null
          completed_at?: string | null
          consumed_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          identifier_masked: string
          requested_at?: string
          revealed_at?: string | null
          revealed_by?: string | null
          status?: string
          temp_secret_hash?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          account_id?: string
          account_type?: string
          admin_notification_error?: string | null
          admin_notified_at?: string | null
          completed_at?: string | null
          consumed_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          identifier_masked?: string
          requested_at?: string
          revealed_at?: string | null
          revealed_by?: string | null
          status?: string
          temp_secret_hash?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      mindcheck_page_visits: {
        Row: {
          device_type: string | null
          id: string
          referrer: string | null
          session_id: string
          source: string | null
          user_agent: string | null
          visited_at: string
        }
        ComputedFields: never
        Insert: {
          device_type?: string | null
          id?: string
          referrer?: string | null
          session_id: string
          source?: string | null
          user_agent?: string | null
          visited_at?: string
        }
        Update: {
          device_type?: string | null
          id?: string
          referrer?: string | null
          session_id?: string
          source?: string | null
          user_agent?: string | null
          visited_at?: string
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          email: string
          id: string
          is_active: boolean
          subscribed_at: string
        }
        ComputedFields: never
        Insert: {
          email: string
          id?: string
          is_active?: boolean
          subscribed_at?: string
        }
        Update: {
          email?: string
          id?: string
          is_active?: boolean
          subscribed_at?: string
        }
        Relationships: []
      }
      newsletters: {
        Row: {
          content: string
          created_at: string
          id: string
          image_url: string | null
          recipient_count: number | null
          recipient_filter: Json | null
          scheduled_at: string | null
          sent_at: string | null
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          recipient_count?: number | null
          recipient_filter?: Json | null
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          image_url?: string | null
          recipient_count?: number | null
          recipient_filter?: Json | null
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          id: string
          invoice_id: string
          notes: string | null
          payment_date: string
          payment_method: string
          recorded_by: string | null
          reference_number: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          invoice_id: string
          notes?: string | null
          payment_date?: string
          payment_method?: string
          recorded_by?: string | null
          reference_number?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          invoice_id?: string
          notes?: string | null
          payment_date?: string
          payment_method?: string
          recorded_by?: string | null
          reference_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      psych_assessment_catalog: {
        Row: {
          category: string
          credit_cost: number
          description: string
          duration_minutes: number
          id: string
          is_active: boolean
          name: string
          question_count: number
          short_name: string
          sort_order: number
          unit_price_ugx: number
        }
        ComputedFields: never
        Insert: {
          category: string
          credit_cost?: number
          description: string
          duration_minutes?: number
          id: string
          is_active?: boolean
          name: string
          question_count?: number
          short_name: string
          sort_order?: number
          unit_price_ugx?: number
        }
        Update: {
          category?: string
          credit_cost?: number
          description?: string
          duration_minutes?: number
          id?: string
          is_active?: boolean
          name?: string
          question_count?: number
          short_name?: string
          sort_order?: number
          unit_price_ugx?: number
        }
        Relationships: []
      }
      psych_company_wallets: {
        Row: {
          company_id: string
          credit_balance: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          credit_balance?: number
          updated_at?: string
        }
        Update: {
          company_id?: string
          credit_balance?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "psych_company_wallets_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "corporate_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      psych_credit_ledger: {
        Row: {
          balance_after: number
          company_id: string
          created_at: string
          created_by: string | null
          delta: number
          id: string
          invite_id: string | null
          order_id: string | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          balance_after: number
          company_id: string
          created_at?: string
          created_by?: string | null
          delta: number
          id?: string
          invite_id?: string | null
          order_id?: string | null
          reason: string
        }
        Update: {
          balance_after?: number
          company_id?: string
          created_at?: string
          created_by?: string | null
          delta?: number
          id?: string
          invite_id?: string | null
          order_id?: string | null
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "psych_credit_ledger_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "corporate_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "psych_credit_ledger_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "psych_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      psych_credit_packs: {
        Row: {
          credits: number
          id: string
          is_active: boolean
          name: string
          price_ugx: number
          price_usd: number | null
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          credits: number
          id: string
          is_active?: boolean
          name: string
          price_ugx: number
          price_usd?: number | null
          sort_order?: number
        }
        Update: {
          credits?: number
          id?: string
          is_active?: boolean
          name?: string
          price_ugx?: number
          price_usd?: number | null
          sort_order?: number
        }
        Relationships: []
      }
      psych_invites: {
        Row: {
          admin_id: string | null
          catalog_id: string
          company_id: string
          completed_at: string | null
          created_at: string
          credits_charged: number
          department: string | null
          employee_email: string | null
          employee_name: string
          employee_role: string | null
          expires_at: string
          id: string
          opened_at: string | null
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          catalog_id: string
          company_id: string
          completed_at?: string | null
          created_at?: string
          credits_charged?: number
          department?: string | null
          employee_email?: string | null
          employee_name: string
          employee_role?: string | null
          expires_at?: string
          id?: string
          opened_at?: string | null
          status?: string
          token?: string
        }
        Update: {
          admin_id?: string | null
          catalog_id?: string
          company_id?: string
          completed_at?: string | null
          created_at?: string
          credits_charged?: number
          department?: string | null
          employee_email?: string | null
          employee_name?: string
          employee_role?: string | null
          expires_at?: string
          id?: string
          opened_at?: string | null
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "psych_invites_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "corporate_hr_admins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "psych_invites_catalog_id_fkey"
            columns: ["catalog_id"]
            isOneToOne: false
            referencedRelation: "psych_assessment_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "psych_invites_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "corporate_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      psych_orders: {
        Row: {
          admin_id: string | null
          amount_ugx: number
          company_id: string
          created_at: string
          credits: number
          currency: string
          id: string
          notes: string | null
          pack_id: string | null
          paid_at: string | null
          payer_email: string | null
          payer_name: string | null
          payer_phone: string | null
          payment_method: string | null
          payment_ref: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          amount_ugx: number
          company_id: string
          created_at?: string
          credits: number
          currency?: string
          id?: string
          notes?: string | null
          pack_id?: string | null
          paid_at?: string | null
          payer_email?: string | null
          payer_name?: string | null
          payer_phone?: string | null
          payment_method?: string | null
          payment_ref?: string | null
          status?: string
        }
        Update: {
          admin_id?: string | null
          amount_ugx?: number
          company_id?: string
          created_at?: string
          credits?: number
          currency?: string
          id?: string
          notes?: string | null
          pack_id?: string | null
          paid_at?: string | null
          payer_email?: string | null
          payer_name?: string | null
          payer_phone?: string | null
          payment_method?: string | null
          payment_ref?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "psych_orders_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "corporate_hr_admins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "psych_orders_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "corporate_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "psych_orders_pack_id_fkey"
            columns: ["pack_id"]
            isOneToOne: false
            referencedRelation: "psych_credit_packs"
            referencedColumns: ["id"]
          },
        ]
      }
      psych_responses: {
        Row: {
          answers: NonNullable<Json>
          catalog_id: string
          company_id: string
          completed_at: string
          id: string
          invite_id: string
          report: NonNullable<Json>
          scores: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          catalog_id: string
          company_id: string
          completed_at?: string
          id?: string
          invite_id: string
          report?: NonNullable<Json>
          scores?: NonNullable<Json>
        }
        Update: {
          answers?: NonNullable<Json>
          catalog_id?: string
          company_id?: string
          completed_at?: string
          id?: string
          invite_id?: string
          report?: NonNullable<Json>
          scores?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "psych_responses_catalog_id_fkey"
            columns: ["catalog_id"]
            isOneToOne: false
            referencedRelation: "psych_assessment_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "psych_responses_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "corporate_companies"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "psych_responses_invite_id_fkey"
            columns: ["invite_id"]
            isOneToOne: true
            referencedRelation: "psych_invites"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_clicks: {
        Row: {
          booking_id: string | null
          clicked_at: string
          converted: boolean
          id: string
          ip_hash: string | null
          referral_link_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          clicked_at?: string
          converted?: boolean
          id?: string
          ip_hash?: string | null
          referral_link_id: string
          user_agent?: string | null
        }
        Update: {
          booking_id?: string | null
          clicked_at?: string
          converted?: boolean
          id?: string
          ip_hash?: string | null
          referral_link_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "referral_clicks_referral_link_id_fkey"
            columns: ["referral_link_id"]
            isOneToOne: false
            referencedRelation: "referral_links"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_conversions: {
        Row: {
          booking_id: string | null
          booking_reference: string | null
          client_email: string | null
          client_name: string | null
          client_phone: string | null
          converted_at: string
          discount_applied: number
          id: string
          notes: string | null
          referral_link_id: string
          reward_amount: number
          reward_currency: string
          reward_issued: boolean
          reward_issued_at: string | null
          reward_issued_by: string | null
          session_amount_kes: number
          stage: string
          stage_updated_at: string
          stages_notified: string[]
        }
        ComputedFields: never
        Insert: {
          booking_id?: string | null
          booking_reference?: string | null
          client_email?: string | null
          client_name?: string | null
          client_phone?: string | null
          converted_at?: string
          discount_applied?: number
          id?: string
          notes?: string | null
          referral_link_id: string
          reward_amount?: number
          reward_currency?: string
          reward_issued?: boolean
          reward_issued_at?: string | null
          reward_issued_by?: string | null
          session_amount_kes?: number
          stage?: string
          stage_updated_at?: string
          stages_notified?: string[]
        }
        Update: {
          booking_id?: string | null
          booking_reference?: string | null
          client_email?: string | null
          client_name?: string | null
          client_phone?: string | null
          converted_at?: string
          discount_applied?: number
          id?: string
          notes?: string | null
          referral_link_id?: string
          reward_amount?: number
          reward_currency?: string
          reward_issued?: boolean
          reward_issued_at?: string | null
          reward_issued_by?: string | null
          session_amount_kes?: number
          stage?: string
          stage_updated_at?: string
          stages_notified?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "referral_conversions_referral_link_id_fkey"
            columns: ["referral_link_id"]
            isOneToOne: false
            referencedRelation: "referral_links"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_links: {
        Row: {
          country: string
          created_at: string
          created_by: string | null
          currency: string
          custom_message: string | null
          discount_amount: number
          discount_amount_kes: number
          id: string
          is_active: boolean
          link_type: string
          market: string
          notes: string | null
          referrer_email: string | null
          referrer_name: string
          referrer_phone: string | null
          reward_kind: string
          reward_percent: number
          reward_type: string
          reward_value: number
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          country?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          custom_message?: string | null
          discount_amount?: number
          discount_amount_kes?: number
          id?: string
          is_active?: boolean
          link_type?: string
          market?: string
          notes?: string | null
          referrer_email?: string | null
          referrer_name: string
          referrer_phone?: string | null
          reward_kind?: string
          reward_percent?: number
          reward_type?: string
          reward_value?: number
          slug: string
          updated_at?: string
        }
        Update: {
          country?: string
          created_at?: string
          created_by?: string | null
          currency?: string
          custom_message?: string | null
          discount_amount?: number
          discount_amount_kes?: number
          id?: string
          is_active?: boolean
          link_type?: string
          market?: string
          notes?: string | null
          referrer_email?: string | null
          referrer_name?: string
          referrer_phone?: string | null
          reward_kind?: string
          reward_percent?: number
          reward_type?: string
          reward_value?: number
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      referral_rewards: {
        Row: {
          amount: number
          approved_at: string | null
          approved_by: string | null
          conversion_id: string | null
          created_at: string
          currency: string
          id: string
          notes: string | null
          redeemed_at: string | null
          referral_link_id: string
          referrer_email: string | null
          referrer_name: string | null
          referrer_phone: string | null
          reward_kind: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          conversion_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          notes?: string | null
          redeemed_at?: string | null
          referral_link_id: string
          referrer_email?: string | null
          referrer_name?: string | null
          referrer_phone?: string | null
          reward_kind?: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          conversion_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          notes?: string | null
          redeemed_at?: string | null
          referral_link_id?: string
          referrer_email?: string | null
          referrer_name?: string | null
          referrer_phone?: string | null
          reward_kind?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_rewards_conversion_id_fkey"
            columns: ["conversion_id"]
            isOneToOne: false
            referencedRelation: "referral_conversions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_rewards_referral_link_id_fkey"
            columns: ["referral_link_id"]
            isOneToOne: false
            referencedRelation: "referral_links"
            referencedColumns: ["id"]
          },
        ]
      }
      safety_alerts: {
        Row: {
          client_id: string
          created_at: string
          crisis_message_shown: boolean
          id: string
          notified_at: string
          payload: NonNullable<Json>
          resolved: boolean
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          submission_id: string | null
          therapist_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          crisis_message_shown?: boolean
          id?: string
          notified_at?: string
          payload?: NonNullable<Json>
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          submission_id?: string | null
          therapist_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          crisis_message_shown?: boolean
          id?: string
          notified_at?: string
          payload?: NonNullable<Json>
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          submission_id?: string | null
          therapist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "safety_alerts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_alerts_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "tool_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "safety_alerts_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapist_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      session_feedback: {
        Row: {
          client_consented_to_display: boolean
          client_display_name: string | null
          client_name: string | null
          created_at: string
          flagged_for_review: boolean
          id: string
          open_comment: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          session_addressed: string
          session_code: string
          star_rating: number
          submitted_at: string
          therapist_fit: string
          therapist_name: string
          therapist_slug: string | null
          would_rebook: string
          would_recommend: string
        }
        ComputedFields: never
        Insert: {
          client_consented_to_display?: boolean
          client_display_name?: string | null
          client_name?: string | null
          created_at?: string
          flagged_for_review?: boolean
          id?: string
          open_comment?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          session_addressed: string
          session_code: string
          star_rating: number
          submitted_at?: string
          therapist_fit: string
          therapist_name: string
          therapist_slug?: string | null
          would_rebook: string
          would_recommend: string
        }
        Update: {
          client_consented_to_display?: boolean
          client_display_name?: string | null
          client_name?: string | null
          created_at?: string
          flagged_for_review?: boolean
          id?: string
          open_comment?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          session_addressed?: string
          session_code?: string
          star_rating?: number
          submitted_at?: string
          therapist_fit?: string
          therapist_name?: string
          therapist_slug?: string | null
          would_rebook?: string
          would_recommend?: string
        }
        Relationships: []
      }
      site_sections: {
        Row: {
          data: NonNullable<Json>
          id: string
          is_visible: boolean
          section_key: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          data?: NonNullable<Json>
          id?: string
          is_visible?: boolean
          section_key: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          data?: NonNullable<Json>
          id?: string
          is_visible?: boolean
          section_key?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      specialist_availability: {
        Row: {
          day_of_week: number
          end_time: string
          id: string
          is_available: boolean
          specialist_id: string
          start_time: string
        }
        ComputedFields: never
        Insert: {
          day_of_week: number
          end_time: string
          id?: string
          is_available?: boolean
          specialist_id: string
          start_time: string
        }
        Update: {
          day_of_week?: number
          end_time?: string
          id?: string
          is_available?: boolean
          specialist_id?: string
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "specialist_availability_specialist_id_fkey"
            columns: ["specialist_id"]
            isOneToOne: false
            referencedRelation: "specialists"
            referencedColumns: ["id"]
          },
        ]
      }
      specialist_certificates: {
        Row: {
          certificate_name: string
          certificate_url: string
          created_at: string
          id: string
          specialist_id: string
        }
        ComputedFields: never
        Insert: {
          certificate_name: string
          certificate_url: string
          created_at?: string
          id?: string
          specialist_id: string
        }
        Update: {
          certificate_name?: string
          certificate_url?: string
          created_at?: string
          id?: string
          specialist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "specialist_certificates_specialist_id_fkey"
            columns: ["specialist_id"]
            isOneToOne: false
            referencedRelation: "specialists"
            referencedColumns: ["id"]
          },
        ]
      }
      specialist_reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          is_verified: boolean
          rating: number
          reviewer_name: string
          source_feedback_id: string | null
          specialist_id: string
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          is_verified?: boolean
          rating: number
          reviewer_name: string
          source_feedback_id?: string | null
          specialist_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          is_verified?: boolean
          rating?: number
          reviewer_name?: string
          source_feedback_id?: string | null
          specialist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "specialist_reviews_specialist_id_fkey"
            columns: ["specialist_id"]
            isOneToOne: false
            referencedRelation: "specialists"
            referencedColumns: ["id"]
          },
        ]
      }
      specialists: {
        Row: {
          available_options: string[]
          bio: string | null
          certifications: string[] | null
          country: string
          created_at: string
          education: string | null
          experience_years: number
          id: string
          image_url: string | null
          is_active: boolean
          kenya: boolean
          languages: string[]
          name: string
          price_per_hour: number
          specialties: string[]
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          available_options?: string[]
          bio?: string | null
          certifications?: string[] | null
          country?: string
          created_at?: string
          education?: string | null
          experience_years?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          kenya?: boolean
          languages?: string[]
          name: string
          price_per_hour: number
          specialties?: string[]
          type: string
          updated_at?: string
        }
        Update: {
          available_options?: string[]
          bio?: string | null
          certifications?: string[] | null
          country?: string
          created_at?: string
          education?: string | null
          experience_years?: number
          id?: string
          image_url?: string | null
          is_active?: boolean
          kenya?: boolean
          languages?: string[]
          name?: string
          price_per_hour?: number
          specialties?: string[]
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      submission_reactions: {
        Row: {
          client_id: string
          created_at: string
          emoji: string
          id: string
          note: string | null
          seen_by_client: boolean
          submission_id: string
          therapist_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          emoji: string
          id?: string
          note?: string | null
          seen_by_client?: boolean
          submission_id: string
          therapist_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          emoji?: string
          id?: string
          note?: string | null
          seen_by_client?: boolean
          submission_id?: string
          therapist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "submission_reactions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submission_reactions_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "tool_submissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "submission_reactions_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapist_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      tax_codes: {
        Row: {
          code: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          rate: number
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          rate?: number
          type?: string
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          rate?: number
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      therapist_accounts: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          is_active: boolean
          must_change_password: boolean
          phone: string | null
          professional_title: string | null
          specialisation: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          is_active?: boolean
          must_change_password?: boolean
          phone?: string | null
          professional_title?: string | null
          specialisation?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean
          must_change_password?: boolean
          phone?: string | null
          professional_title?: string | null
          specialisation?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      therapist_clients: {
        Row: {
          access_token: string
          amount_ugx: number | null
          client_code: string | null
          client_type: string
          consent_signed: boolean
          consent_signed_at: string | null
          consent_token: string | null
          country: string | null
          created_at: string
          duration_mins: number | null
          email: string | null
          full_name: string
          id: string
          innerspark_share_ugx: number | null
          last_seen_at: string | null
          last_session_date: string | null
          next_session_date: string | null
          paid_status: string | null
          passcode_hash: string | null
          phone: string | null
          presenting_concern: string | null
          receipt_number: string | null
          receipt_sent_at: string | null
          receipt_url: string | null
          referral_code: string | null
          referral_discount_percent: number
          referred_by_client_id: string | null
          session_attendance_note: string | null
          session_attendance_status: string | null
          session_attendance_updated_at: string | null
          session_attendance_updated_by: string | null
          session_last_outreach_at: string | null
          session_outreach_count: number
          session_rating: number | null
          session_type: string | null
          session_type_needs_review: boolean
          sessions_purchased: number
          sessions_used: number
          therapist_id: string
          therapist_paid: boolean
          therapist_paid_at: string | null
          therapist_payout_expense_id: string | null
          therapist_share_ugx: number | null
          updated_at: string
          would_rebook: boolean | null
        }
        ComputedFields: never
        Insert: {
          access_token?: string
          amount_ugx?: number | null
          client_code?: string | null
          client_type?: string
          consent_signed?: boolean
          consent_signed_at?: string | null
          consent_token?: string | null
          country?: string | null
          created_at?: string
          duration_mins?: number | null
          email?: string | null
          full_name: string
          id?: string
          innerspark_share_ugx?: number | null
          last_seen_at?: string | null
          last_session_date?: string | null
          next_session_date?: string | null
          paid_status?: string | null
          passcode_hash?: string | null
          phone?: string | null
          presenting_concern?: string | null
          receipt_number?: string | null
          receipt_sent_at?: string | null
          receipt_url?: string | null
          referral_code?: string | null
          referral_discount_percent?: number
          referred_by_client_id?: string | null
          session_attendance_note?: string | null
          session_attendance_status?: string | null
          session_attendance_updated_at?: string | null
          session_attendance_updated_by?: string | null
          session_last_outreach_at?: string | null
          session_outreach_count?: number
          session_rating?: number | null
          session_type?: string | null
          session_type_needs_review?: boolean
          sessions_purchased?: number
          sessions_used?: number
          therapist_id: string
          therapist_paid?: boolean
          therapist_paid_at?: string | null
          therapist_payout_expense_id?: string | null
          therapist_share_ugx?: number | null
          updated_at?: string
          would_rebook?: boolean | null
        }
        Update: {
          access_token?: string
          amount_ugx?: number | null
          client_code?: string | null
          client_type?: string
          consent_signed?: boolean
          consent_signed_at?: string | null
          consent_token?: string | null
          country?: string | null
          created_at?: string
          duration_mins?: number | null
          email?: string | null
          full_name?: string
          id?: string
          innerspark_share_ugx?: number | null
          last_seen_at?: string | null
          last_session_date?: string | null
          next_session_date?: string | null
          paid_status?: string | null
          passcode_hash?: string | null
          phone?: string | null
          presenting_concern?: string | null
          receipt_number?: string | null
          receipt_sent_at?: string | null
          receipt_url?: string | null
          referral_code?: string | null
          referral_discount_percent?: number
          referred_by_client_id?: string | null
          session_attendance_note?: string | null
          session_attendance_status?: string | null
          session_attendance_updated_at?: string | null
          session_attendance_updated_by?: string | null
          session_last_outreach_at?: string | null
          session_outreach_count?: number
          session_rating?: number | null
          session_type?: string | null
          session_type_needs_review?: boolean
          sessions_purchased?: number
          sessions_used?: number
          therapist_id?: string
          therapist_paid?: boolean
          therapist_paid_at?: string | null
          therapist_payout_expense_id?: string | null
          therapist_share_ugx?: number | null
          updated_at?: string
          would_rebook?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "therapist_clients_referred_by_client_id_fkey"
            columns: ["referred_by_client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "therapist_clients_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapist_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      therapist_question_sets: {
        Row: {
          created_at: string
          description: string | null
          id: string
          intro: string | null
          is_active: boolean
          max_score: number | null
          questions: NonNullable<Json>
          scoring_enabled: boolean
          therapist_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          intro?: string | null
          is_active?: boolean
          max_score?: number | null
          questions?: NonNullable<Json>
          scoring_enabled?: boolean
          therapist_id: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          intro?: string | null
          is_active?: boolean
          max_score?: number | null
          questions?: NonNullable<Json>
          scoring_enabled?: boolean
          therapist_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "therapist_question_sets_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapist_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      therapist_session_feedback: {
        Row: {
          client_id: string
          created_at: string
          duration: string
          homework_given: boolean
          homework_text: string | null
          id: string
          is_new_client: boolean
          next_appt_booked: string
          next_appt_date: string | null
          next_appt_service: string | null
          notes: string | null
          progress_status: Database["public"]["Enums"]["session_progress_status"]
          service_delivered: string
          session_date: string
          therapist_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          duration: string
          homework_given?: boolean
          homework_text?: string | null
          id?: string
          is_new_client?: boolean
          next_appt_booked?: string
          next_appt_date?: string | null
          next_appt_service?: string | null
          notes?: string | null
          progress_status?: Database["public"]["Enums"]["session_progress_status"]
          service_delivered: string
          session_date?: string
          therapist_id: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          duration?: string
          homework_given?: boolean
          homework_text?: string | null
          id?: string
          is_new_client?: boolean
          next_appt_booked?: string
          next_appt_date?: string | null
          next_appt_service?: string | null
          notes?: string | null
          progress_status?: Database["public"]["Enums"]["session_progress_status"]
          service_delivered?: string
          session_date?: string
          therapist_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "therapist_session_feedback_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "therapist_session_feedback_therapist_id_fkey"
            columns: ["therapist_id"]
            isOneToOne: false
            referencedRelation: "therapist_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      therapists: {
        Row: {
          availability: string[]
          bio: string | null
          created_at: string
          created_by: string | null
          email: string
          full_name: string
          id: string
          languages: string[]
          license_number: string | null
          license_status: Database["public"]["Enums"]["therapist_license_status"]
          licensing_body: string | null
          phone: string
          photo_url: string | null
          platform_status: Database["public"]["Enums"]["therapist_platform_status"]
          qualification: string | null
          rating: number
          removed_at: string | null
          session_count: number
          session_types: string[]
          specialisations: string[]
          suspension_reason: string | null
          suspension_review_date: string | null
          updated_at: string
          years_experience: number | null
        }
        ComputedFields: never
        Insert: {
          availability?: string[]
          bio?: string | null
          created_at?: string
          created_by?: string | null
          email: string
          full_name: string
          id?: string
          languages?: string[]
          license_number?: string | null
          license_status?: Database["public"]["Enums"]["therapist_license_status"]
          licensing_body?: string | null
          phone: string
          photo_url?: string | null
          platform_status?: Database["public"]["Enums"]["therapist_platform_status"]
          qualification?: string | null
          rating?: number
          removed_at?: string | null
          session_count?: number
          session_types?: string[]
          specialisations?: string[]
          suspension_reason?: string | null
          suspension_review_date?: string | null
          updated_at?: string
          years_experience?: number | null
        }
        Update: {
          availability?: string[]
          bio?: string | null
          created_at?: string
          created_by?: string | null
          email?: string
          full_name?: string
          id?: string
          languages?: string[]
          license_number?: string | null
          license_status?: Database["public"]["Enums"]["therapist_license_status"]
          licensing_body?: string | null
          phone?: string
          photo_url?: string | null
          platform_status?: Database["public"]["Enums"]["therapist_platform_status"]
          qualification?: string | null
          rating?: number
          removed_at?: string | null
          session_count?: number
          session_types?: string[]
          specialisations?: string[]
          suspension_reason?: string | null
          suspension_review_date?: string | null
          updated_at?: string
          years_experience?: number | null
        }
        Relationships: []
      }
      tool_submissions: {
        Row: {
          assignment_tool_id: string
          client_id: string
          id: string
          mood_score: number | null
          payload: NonNullable<Json>
          safety_flag: boolean
          screening_score: number | null
          screening_severity: string | null
          submission_type: string
          submitted_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assignment_tool_id: string
          client_id: string
          id?: string
          mood_score?: number | null
          payload?: NonNullable<Json>
          safety_flag?: boolean
          screening_score?: number | null
          screening_severity?: string | null
          submission_type?: string
          submitted_at?: string
          updated_at?: string
        }
        Update: {
          assignment_tool_id?: string
          client_id?: string
          id?: string
          mood_score?: number | null
          payload?: NonNullable<Json>
          safety_flag?: boolean
          screening_score?: number | null
          screening_severity?: string | null
          submission_type?: string
          submitted_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tool_submissions_assignment_tool_id_fkey"
            columns: ["assignment_tool_id"]
            isOneToOne: false
            referencedRelation: "assignment_tools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tool_submissions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "therapist_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      training_registrations: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          organisation: string | null
          phone_number: string
          position: string | null
          training_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          organisation?: string | null
          phone_number: string
          position?: string | null
          training_id: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          organisation?: string | null
          phone_number?: string
          position?: string | null
          training_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "training_registrations_training_id_fkey"
            columns: ["training_id"]
            isOneToOne: false
            referencedRelation: "trainings"
            referencedColumns: ["id"]
          },
        ]
      }
      trainings: {
        Row: {
          created_at: string
          description: string
          end_time: string | null
          facilitator_name: string
          facilitator_role: string
          facilitator_title: string
          flier_image_url: string | null
          id: string
          is_active: boolean
          meeting_link: string | null
          meeting_password: string | null
          session_focus: string[] | null
          target_audience: string
          title: string
          training_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          end_time?: string | null
          facilitator_name?: string
          facilitator_role?: string
          facilitator_title?: string
          flier_image_url?: string | null
          id?: string
          is_active?: boolean
          meeting_link?: string | null
          meeting_password?: string | null
          session_focus?: string[] | null
          target_audience?: string
          title: string
          training_date: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          end_time?: string | null
          facilitator_name?: string
          facilitator_role?: string
          facilitator_title?: string
          flier_image_url?: string | null
          id?: string
          is_active?: boolean
          meeting_link?: string | null
          meeting_password?: string | null
          session_focus?: string[] | null
          target_audience?: string
          title?: string
          training_date?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      whisper_events: {
        Row: {
          country: string | null
          created_at: string
          event_type: string
          id: string
          metadata: Json | null
          referrer: string | null
          user_agent: string | null
          whisper_id: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          event_type: string
          id?: string
          metadata?: Json | null
          referrer?: string | null
          user_agent?: string | null
          whisper_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          event_type?: string
          id?: string
          metadata?: Json | null
          referrer?: string | null
          user_agent?: string | null
          whisper_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "whisper_events_whisper_id_fkey"
            columns: ["whisper_id"]
            isOneToOne: false
            referencedRelation: "whispers"
            referencedColumns: ["id"]
          },
        ]
      }
      whispers: {
        Row: {
          ai_analyzed_at: string | null
          ai_crisis: boolean | null
          ai_language_detected: string | null
          ai_sentiment: string | null
          ai_summary: string | null
          ai_theme: string | null
          ai_urgency: string | null
          audio_path: string
          country: string | null
          created_at: string
          duration_seconds: number | null
          email: string | null
          id: string
          language: string | null
          public_token: string
          replied_by: string | null
          reply_audio_path: string | null
          reply_channel: string
          reply_sent_at: string | null
          reply_text: string | null
          source: string | null
          status: string
          topic_hint: string | null
          updated_at: string
          user_agent: string | null
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          ai_analyzed_at?: string | null
          ai_crisis?: boolean | null
          ai_language_detected?: string | null
          ai_sentiment?: string | null
          ai_summary?: string | null
          ai_theme?: string | null
          ai_urgency?: string | null
          audio_path: string
          country?: string | null
          created_at?: string
          duration_seconds?: number | null
          email?: string | null
          id?: string
          language?: string | null
          public_token?: string
          replied_by?: string | null
          reply_audio_path?: string | null
          reply_channel?: string
          reply_sent_at?: string | null
          reply_text?: string | null
          source?: string | null
          status?: string
          topic_hint?: string | null
          updated_at?: string
          user_agent?: string | null
          whatsapp_number?: string | null
        }
        Update: {
          ai_analyzed_at?: string | null
          ai_crisis?: boolean | null
          ai_language_detected?: string | null
          ai_sentiment?: string | null
          ai_summary?: string | null
          ai_theme?: string | null
          ai_urgency?: string | null
          audio_path?: string
          country?: string | null
          created_at?: string
          duration_seconds?: number | null
          email?: string | null
          id?: string
          language?: string | null
          public_token?: string
          replied_by?: string | null
          reply_audio_path?: string | null
          reply_channel?: string
          reply_sent_at?: string | null
          reply_text?: string | null
          source?: string | null
          status?: string
          topic_hint?: string | null
          updated_at?: string
          user_agent?: string | null
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      who5_cta_clicks: {
        Row: {
          clicked_at: string
          cta_type: string
          device_type: string | null
          id: string
          session_id: string
          source: string | null
        }
        ComputedFields: never
        Insert: {
          clicked_at?: string
          cta_type: string
          device_type?: string | null
          id?: string
          session_id: string
          source?: string | null
        }
        Update: {
          clicked_at?: string
          cta_type?: string
          device_type?: string | null
          id?: string
          session_id?: string
          source?: string | null
        }
        Relationships: []
      }
      who5_sessions: {
        Row: {
          abandoned_at: string | null
          completed_at: string | null
          created_at: string
          device_type: string | null
          id: string
          last_question_reached: number | null
          percentage_score: number | null
          raw_score: number | null
          referrer: string | null
          session_id: string
          source: string | null
          started_at: string
          time_taken_seconds: number | null
          user_agent: string | null
          wellbeing_level: string | null
        }
        ComputedFields: never
        Insert: {
          abandoned_at?: string | null
          completed_at?: string | null
          created_at?: string
          device_type?: string | null
          id?: string
          last_question_reached?: number | null
          percentage_score?: number | null
          raw_score?: number | null
          referrer?: string | null
          session_id: string
          source?: string | null
          started_at?: string
          time_taken_seconds?: number | null
          user_agent?: string | null
          wellbeing_level?: string | null
        }
        Update: {
          abandoned_at?: string | null
          completed_at?: string | null
          created_at?: string
          device_type?: string | null
          id?: string
          last_question_reached?: number | null
          percentage_score?: number | null
          raw_score?: number | null
          referrer?: string | null
          session_id?: string
          source?: string | null
          started_at?: string
          time_taken_seconds?: number | null
          user_agent?: string | null
          wellbeing_level?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _cp_create_session: {
        Args: {
          _client_id: string
          _purpose: string
          _reset_request_id?: string
        }
        Returns: string
      }
      _cp_hash: { Args: { _v: string }; Returns: string }
      _cp_new_token: { Args: Record<PropertyKey, never>; Returns: string }
      _cp_norm_phone: { Args: { _p: string }; Returns: string }
      _cp_session_client: {
        Args: { _purpose?: string; _session: string }
        Returns: string
      }
      add_submission_reaction: {
        Args: { _emoji: string; _note: string; _submission_id: string }
        Returns: string
      }
      admin_auto_flag_missed_sessions: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      admin_client_detail: { Args: { _client_id: string }; Returns: Json }
      admin_client_homework: { Args: { _client_id: string }; Returns: Json }
      admin_client_session_balances: {
        Args: Record<PropertyKey, never>
        Returns: {
          client_id: string
          sessions_purchased: number
          sessions_remaining: number
          sessions_used: number
        }[]
      }
      admin_corporate_account_overview: {
        Args: { _company_id: string }
        Returns: Json
      }
      admin_create_client:
        | {
            Args: {
              _amount_ugx?: number
              _country?: string
              _duration_mins?: number
              _email?: string
              _full_name: string
              _last_session_date?: string
              _next_session_date?: string
              _paid_status?: string
              _phone?: string
              _presenting_concern?: string
              _session_rating?: number
              _session_type?: string
              _therapist_id: string
              _therapist_share_ugx?: number
              _would_rebook?: boolean
            }
            Returns: string
          }
        | {
            Args: {
              _amount_ugx?: number
              _client_type?: string
              _country?: string
              _duration_mins?: number
              _email?: string
              _full_name: string
              _last_session_date?: string
              _next_session_date?: string
              _paid_status?: string
              _phone?: string
              _presenting_concern?: string
              _session_rating?: number
              _session_type?: string
              _therapist_id: string
              _therapist_share_ugx?: number
              _would_rebook?: boolean
            }
            Returns: string
          }
      admin_delete_client: { Args: { _client_id: string }; Returns: boolean }
      admin_ensure_client_referral_link: {
        Args: { _client_id: string }
        Returns: string
      }
      admin_generate_client_consent_token: {
        Args: { _client_id: string }
        Returns: string
      }
      admin_list_ad_sales_leads: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_list_all_clients: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_list_assessment_contact_emails: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
        }[]
      }
      admin_list_client_referrals: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          id: string
          referred_name: string
          referred_phone: string
          referrer_code: string
          referrer_name: string
          reward_amount_ugx: number
          reward_percent: number
          status: string
        }[]
      }
      admin_list_enquiries: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_list_referral_rewards: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_list_session_logs: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_mark_client_referral_rewarded: {
        Args: { _amount_ugx: number; _event_id: string }
        Returns: boolean
      }
      admin_overview_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      admin_revenue_by_session_type: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_send_paid_client_to_whatsapp_sales: {
        Args: {
          _amount_ugx: number
          _booking_type?: string
          _client_id: string
          _country?: string
          _name: string
          _paid_at: string
          _phone: string
        }
        Returns: string
      }
      admin_set_client_session_balance: {
        Args: {
          _client_id: string
          _sessions_purchased: number
          _sessions_used: number
        }
        Returns: boolean
      }
      admin_set_client_temporary_passcode: {
        Args: {
          _client_id: string
          _request_id: string
          _temporary_passcode: string
        }
        Returns: boolean
      }
      admin_set_corporate_hr_active: {
        Args: { _active: boolean; _admin_id: string; _company_id: string }
        Returns: boolean
      }
      admin_set_referral_reward_status: {
        Args: {
          _amount?: number
          _notes?: string
          _reward_id: string
          _status: string
        }
        Returns: Json
      }
      admin_set_referral_stage: {
        Args: { _conversion_id: string; _stage: string }
        Returns: Json
      }
      admin_set_session_attendance: {
        Args: {
          _bump_outreach?: boolean
          _client_id: string
          _note?: string
          _status: string
        }
        Returns: boolean
      }
      admin_set_therapist_paid: {
        Args: { _client_id: string; _paid: boolean }
        Returns: Json
      }
      admin_therapist_performance: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_update_ad_sales_lead: {
        Args: {
          _id: string
          _paid_amount_ugx?: number
          _paid_at?: string
          _status: string
        }
        Returns: boolean
      }
      admin_update_client_identity: {
        Args: {
          _client_id: string
          _country?: string
          _email?: string
          _full_name: string
          _phone?: string
        }
        Returns: boolean
      }
      admin_update_client_tracker: {
        Args: {
          _amount_ugx?: number
          _client_id: string
          _client_type?: string
          _country?: string
          _duration_mins?: number
          _innerspark_share_ugx?: number
          _last_session_date?: string
          _next_session_date?: string
          _paid_status?: string
          _receipt_number?: string
          _receipt_url?: string
          _session_rating?: number
          _session_type?: string
          _therapist_share_ugx?: number
          _would_rebook?: boolean
        }
        Returns: boolean
      }
      admin_update_corporate_request: {
        Args: { _request_id: string; _status: string }
        Returns: boolean
      }
      amani_is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      amani_record_event: {
        Args: { _event: string; _org: string }
        Returns: undefined
      }
      claim_manual_password_reset: {
        Args: { _admin_id: string; _request_id: string }
        Returns: boolean
      }
      clear_mindcheck_data: {
        Args: { tables_to_clear: string[] }
        Returns: Json
      }
      client_accept_invite: {
        Args: { _invite: string; _new_passcode: string }
        Returns: Json
      }
      client_complete_reset: {
        Args: { _new_passcode: string; _session: string }
        Returns: Json
      }
      client_login: {
        Args: { _contact: string; _passcode: string }
        Returns: Json
      }
      client_logout: { Args: { _session: string }; Returns: boolean }
      client_session_reactions: { Args: { _session: string }; Returns: Json[] }
      client_session_save_submission: {
        Args: {
          _assignment_tool_id: string
          _final: boolean
          _mood_score?: number
          _payload: Json
          _safety_flag?: boolean
          _screening_score?: number
          _screening_severity?: string
          _session: string
        }
        Returns: Json
      }
      client_session_snapshot: { Args: { _session: string }; Returns: Json }
      client_snapshot: { Args: { _token: string }; Returns: Json }
      complete_client_temporary_reset: {
        Args: { _new_passcode: string; _request_id: string; _token: string }
        Returns: boolean
      }
      complete_employee_screening: {
        Args: { _employee_id: string; _gender?: string; _proof?: string }
        Returns: boolean
      }
      confirm_client_consent: { Args: { _token: string }; Returns: Json }
      create_ad_sales_lead: {
        Args: {
          _booking_type?: string
          _email?: string
          _expected_value_ugx?: number
          _gbraid?: string
          _gclid?: string
          _landing_path?: string
          _lead_reference: string
          _name?: string
          _phone?: string
          _session_format?: string
          _utm_campaign?: string
          _utm_content?: string
          _utm_medium?: string
          _utm_source?: string
          _utm_term?: string
          _wbraid?: string
        }
        Returns: string
      }
      create_assignment_schedule: {
        Args: {
          _assignment_tool_id: string
          _days_of_week: number[]
          _end_date: string
          _frequency: string
          _start_date: string
          _time_of_day: string
        }
        Returns: string
      }
      create_client_assignment: {
        Args: { _client_id: string; _personal_note: string; _tools: Json }
        Returns: string
      }
      delete_assignment_schedule: { Args: { _id: string }; Returns: boolean }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      enrich_chat_lead: {
        Args: { _email: string; _id: string; _message: string; _name: string }
        Returns: boolean
      }
      get_campaign_by_slug: { Args: { _slug: string }; Returns: Json }
      get_campaign_completion: { Args: { _company_id: string }; Returns: Json }
      get_client_by_token: { Args: { _token: string }; Returns: Json }
      get_client_consent: { Args: { _token: string }; Returns: Json }
      get_client_reactions_by_token: { Args: { _token: string }; Returns: Json }
      get_company_hr_dashboard_stats: {
        Args: { _company_id: string; _min_group?: number }
        Returns: Json
      }
      get_company_public: {
        Args: { p_company_id: string }
        Returns: {
          name: string
          slug: string
        }[]
      }
      get_doctor_email_by_phone: { Args: { _phone: string }; Returns: string }
      get_public_testimonials: {
        Args: { _limit?: number; _market?: string }
        Returns: {
          client_display_name: string
          id: string
          open_comment: string
          star_rating: number
          submitted_at: string
        }[]
      }
      get_referral_link_by_slug: { Args: { _slug: string }; Returns: Json }
      get_referral_link_stats: { Args: { _link_id: string }; Returns: Json }
      get_service_recommendation_details: {
        Args: { _report_id: string; _service_id: string }
        Returns: Json
      }
      get_training_join_details: {
        Args: { _email: string; _training_id: string }
        Returns: {
          meeting_link: string
          meeting_password: string
        }[]
      }
      get_whisper_by_token: { Args: { _token: string }; Returns: Json }
      has_page_access: {
        Args: { _page_key: string; _user_id: string }
        Returns: boolean
      }
      has_recent_password_check: {
        Args: { _minutes?: number }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_client_therapist: { Args: { _client_id: string }; Returns: boolean }
      is_corporate_hr_admin_for: {
        Args: { _company_id: string }
        Returns: boolean
      }
      issue_client_invite: { Args: { _client_id: string }; Returns: Json }
      issue_client_temporary_passcode: {
        Args: {
          _admin_id: string
          _request_id: string
          _temporary_passcode: string
        }
        Returns: boolean
      }
      list_public_trainings: {
        Args: Record<PropertyKey, never>
        Returns: Json[]
      }
      lock_campaign_slug: { Args: { _slug: string }; Returns: undefined }
      log_referral_click: {
        Args: { _ip_hash?: string; _slug: string; _user_agent?: string }
        Returns: string
      }
      log_session_feedback: {
        Args: {
          _client_id: string
          _duration: string
          _homework_given: boolean
          _homework_text: string
          _is_new_client: boolean
          _next_appt_booked: string
          _next_appt_date: string
          _next_appt_service: string
          _notes: string
          _progress_status: Database["public"]["Enums"]["session_progress_status"]
          _service_delivered: string
          _session_date: string
        }
        Returns: string
      }
      lookup_employee_by_code: { Args: { _code: string }; Returns: Json }
      lookup_employee_by_token: { Args: { _token: string }; Returns: Json }
      match_specialist_by_name: { Args: { _name: string }; Returns: string }
      merge_feedback_therapist_names: {
        Args: { _from: string; _to: string }
        Returns: number
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      positive_therapist_popup_reviews: {
        Args: Record<PropertyKey, never>
        Returns: {
          comment: string
          created_at: string
          id: string
          is_verified: boolean
          rating: number
          reviewer_name: string
          specialists: Json
          therapist_fit: string
        }[]
      }
      psych_confirm_order_paid: {
        Args: { _order_id: string; _payment_ref?: string }
        Returns: Json
      }
      psych_create_invite: {
        Args: {
          _catalog_id: string
          _company_id: string
          _department?: string
          _employee_email?: string
          _employee_name: string
          _employee_role?: string
        }
        Returns: Json
      }
      psych_create_order: {
        Args: {
          _company_id: string
          _pack_id: string
          _payer_email?: string
          _payer_name?: string
          _payer_phone?: string
          _payment_method?: string
        }
        Returns: Json
      }
      psych_get_invite_public: { Args: { _token: string }; Returns: Json }
      psych_hr_overview: { Args: { _company_id: string }; Returns: Json }
      psych_submit_response: {
        Args: { _answers: Json; _report: Json; _scores: Json; _token: string }
        Returns: Json
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      recalc_doctor_monthly_commissions: {
        Args: { _doctor_id: string; _month_start: string }
        Returns: undefined
      }
      record_referral_conversion: {
        Args: {
          _booking_reference?: string
          _client_name?: string
          _client_phone?: string
          _session_amount_kes?: number
          _slug: string
        }
        Returns: string
      }
      revoke_client_sessions: { Args: { _client_id: string }; Returns: number }
      save_tool_submission: {
        Args: {
          _assignment_tool_id: string
          _final: boolean
          _mood_score?: number
          _payload: Json
          _safety_flag?: boolean
          _screening_score?: number
          _screening_severity?: string
          _token: string
        }
        Returns: Json
      }
      set_client_passcode: {
        Args: { _passcode: string; _token: string }
        Returns: boolean
      }
      set_or_complete_client_passcode: {
        Args: { _new_passcode: string; _token: string }
        Returns: boolean
      }
      slugify_company_name: { Args: { _name: string }; Returns: string }
      submit_chat_lead: {
        Args: {
          _anonymous_id: string
          _intent: string
          _phone: string
          _session_id: string
          _source_path: string
        }
        Returns: string
      }
      sync_form_emails_to_subscribers: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      therapist_client_overview: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      therapist_question_set_stats: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      track_assessment_abandonment: {
        Args: { p_session_id: string }
        Returns: undefined
      }
      track_assessment_completion: {
        Args: {
          p_max_score: number
          p_score: number
          p_session_id: string
          p_severity_level: string
          p_total_questions: number
        }
        Returns: undefined
      }
      track_assessment_progress: {
        Args: { p_last_question: number; p_session_id: string }
        Returns: undefined
      }
      track_who5_abandonment: {
        Args: { p_session_id: string }
        Returns: undefined
      }
      track_who5_completion: {
        Args: {
          p_percentage_score: number
          p_raw_score: number
          p_session_id: string
          p_time_taken_seconds: number
          p_wellbeing_level: string
        }
        Returns: undefined
      }
      track_who5_progress: {
        Args: { p_last_question: number; p_session_id: string }
        Returns: undefined
      }
      verify_client_passcode: {
        Args: { _passcode: string; _token: string }
        Returns: boolean
      }
      verify_client_portal_credential: {
        Args: { _passcode: string; _token: string }
        Returns: Json
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "moderator"
        | "user"
        | "finance_admin"
        | "operations_admin"
        | "content_admin"
      session_progress_status:
        | "progressing_well"
        | "steady"
        | "needs_more_support"
        | "at_risk"
        | "crisis_activated"
      therapist_license_status: "verified" | "pending" | "suspended"
      therapist_platform_status: "active" | "inactive" | "suspended" | "removed"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "moderator",
        "user",
        "finance_admin",
        "operations_admin",
        "content_admin",
      ],
      session_progress_status: [
        "progressing_well",
        "steady",
        "needs_more_support",
        "at_risk",
        "crisis_activated",
      ],
      therapist_license_status: ["verified", "pending", "suspended"],
      therapist_platform_status: ["active", "inactive", "suspended", "removed"],
    },
  },
} as const
