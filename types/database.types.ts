export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      nh_admin: {
        Row: {
          id: number
          username: string
          password: string
          nickname: string | null
          avatar: string | null
          email: string | null
          phone: string | null
          status: number
          role_id: number | null
          last_login_time: string | null
          last_login_ip: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          username: string
          password: string
          nickname?: string | null
          avatar?: string | null
          email?: string | null
          phone?: string | null
          status?: number
          role_id?: number | null
          last_login_time?: string | null
          last_login_ip?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          username?: string
          password?: string
          nickname?: string | null
          avatar?: string | null
          email?: string | null
          phone?: string | null
          status?: number
          role_id?: number | null
          last_login_time?: string | null
          last_login_ip?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      goods_group: {
        Row: {
          id: number
          gp_name: string
          is_open: number
          ord: number
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: {
          id?: number
          gp_name: string
          is_open?: number
          ord?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
        Update: {
          id?: number
          gp_name?: string
          is_open?: number
          ord?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
      }
      goods: {
        Row: {
          id: number
          gd_name: string
          gd_description: string | null
          gd_input_sn: string | null
          gd_input_type: number
          gd_keywords: string | null
          gd_ord: number
          gd_is_open: number
          actual_price: number
          retail_price: number | null
          wholesale_price: number | null
          wholesale_discount_type: number
          in_stock: number
          type: number
          buy_limit_num: number | null
          api_status: number
          api_url: string | null
          visit_count: number
          sales_count: number
          picture: string | null
          group_id: number | null
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: {
          id?: number
          gd_name: string
          gd_description?: string | null
          gd_input_sn?: string | null
          gd_input_type?: number
          gd_keywords?: string | null
          gd_ord?: number
          gd_is_open?: number
          actual_price: number
          retail_price?: number | null
          wholesale_price?: number | null
          wholesale_discount_type?: number
          in_stock?: number
          type?: number
          buy_limit_num?: number | null
          api_status?: number
          api_url?: string | null
          visit_count?: number
          sales_count?: number
          picture?: string | null
          group_id?: number | null
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
        Update: {
          id?: number
          gd_name?: string
          gd_description?: string | null
          gd_input_sn?: string | null
          gd_input_type?: number
          gd_keywords?: string | null
          gd_ord?: number
          gd_is_open?: number
          actual_price?: number
          retail_price?: number | null
          wholesale_price?: number | null
          wholesale_discount_type?: number
          in_stock?: number
          type?: number
          buy_limit_num?: number | null
          api_status?: number
          api_url?: string | null
          visit_count?: number
          sales_count?: number
          picture?: string | null
          group_id?: number | null
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
      }
      carmis: {
        Row: {
          id: number
          goods_id: number
          carmi: string
          status: number
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: {
          id?: number
          goods_id: number
          carmi: string
          status?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
        Update: {
          id?: number
          goods_id?: number
          carmi?: string
          status?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
      }
      orders: {
        Row: {
          id: number
          order_sn: string
          goods_id: number | null
          goods_name: string | null
          goods_price: number | null
          buy_amount: number
          total_price: number
          actual_price: number
          search_pwd: string | null
          email: string | null
          info: string | null
          coupon_id: number | null
          pay_id: number | null
          pay_way: string | null
          trade_no: string | null
          status: number
          daili_id: number | null
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: {
          id?: number
          order_sn: string
          goods_id?: number | null
          goods_name?: string | null
          goods_price?: number | null
          buy_amount: number
          total_price: number
          actual_price: number
          search_pwd?: string | null
          email?: string | null
          info?: string | null
          coupon_id?: number | null
          pay_id?: number | null
          pay_way?: string | null
          trade_no?: string | null
          status?: number
          daili_id?: number | null
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
        Update: {
          id?: number
          order_sn?: string
          goods_id?: number | null
          goods_name?: string | null
          goods_price?: number | null
          buy_amount?: number
          total_price?: number
          actual_price?: number
          search_pwd?: string | null
          email?: string | null
          info?: string | null
          coupon_id?: number | null
          pay_id?: number | null
          pay_way?: string | null
          trade_no?: string | null
          status?: number
          daili_id?: number | null
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
      }
      coupons: {
        Row: {
          id: number
          type: number
          coupon: string
          amount: number | null
          discount: number | null
          use_type: number
          use_count: number
          max_count: number
          is_open: number
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: {
          id?: number
          type?: number
          coupon: string
          amount?: number | null
          discount?: number | null
          use_type?: number
          use_count?: number
          max_count?: number
          is_open?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
        Update: {
          id?: number
          type?: number
          coupon?: string
          amount?: number | null
          discount?: number | null
          use_type?: number
          use_count?: number
          max_count?: number
          is_open?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
      }
      coupons_goods: {
        Row: {
          id: number
          coupon_id: number
          goods_id: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          coupon_id: number
          goods_id: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          coupon_id?: number
          goods_id?: number
          created_at?: string
          updated_at?: string
        }
      }
      pays: {
        Row: {
          id: number
          pay_name: string
          pay_check: string | null
          pay_way: string
          merchant_id: string | null
          merchant_key: string | null
          merchant_pem: string | null
          pay_client: number
          is_open: number
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: {
          id?: number
          pay_name: string
          pay_check?: string | null
          pay_way: string
          merchant_id?: string | null
          merchant_key?: string | null
          merchant_pem?: string | null
          pay_client?: number
          is_open?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
        Update: {
          id?: number
          pay_name?: string
          pay_check?: string | null
          pay_way?: string
          merchant_id?: string | null
          merchant_key?: string | null
          merchant_pem?: string | null
          pay_client?: number
          is_open?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
      }
      emailtpls: {
        Row: {
          id: number
          tpl_name: string
          tpl_content: string
          is_open: number
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: {
          id?: number
          tpl_name: string
          tpl_content: string
          is_open?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
        Update: {
          id?: number
          tpl_name?: string
          tpl_content?: string
          is_open?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
      }
      system_settings: {
        Row: {
          id: number
          key: string
          value: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          key: string
          value?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          key?: string
          value?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      daili: {
        Row: {
          id: number
          username: string
          password: string
          nickname: string | null
          phone: string | null
          email: string | null
          group_id: number | null
          balance: number
          total_income: number
          status: number
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: {
          id?: number
          username: string
          password: string
          nickname?: string | null
          phone?: string | null
          email?: string | null
          group_id?: number | null
          balance?: number
          total_income?: number
          status?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
        Update: {
          id?: number
          username?: string
          password?: string
          nickname?: string | null
          phone?: string | null
          email?: string | null
          group_id?: number | null
          balance?: number
          total_income?: number
          status?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
      }
      daili_group: {
        Row: {
          id: number
          name: string
          discount_rate: number
          status: number
          created_at: string
          updated_at: string
          deleted_at: string | null
        }
        Insert: {
          id?: number
          name: string
          discount_rate?: number
          status?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
        Update: {
          id?: number
          name?: string
          discount_rate?: number
          status?: number
          created_at?: string
          updated_at?: string
          deleted_at?: string | null
        }
      }
      fish: {
        Row: {
          id: number
          daili_id: number | null
          order_id: number | null
          commission: number
          status: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          daili_id?: number | null
          order_id?: number | null
          commission: number
          status?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          daili_id?: number | null
          order_id?: number | null
          commission?: number
          status?: number
          created_at?: string
          updated_at?: string
        }
      }
      fish_browse: {
        Row: {
          id: number
          daili_id: number | null
          goods_id: number | null
          visit_count: number
          last_visit_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          daili_id?: number | null
          goods_id?: number | null
          visit_count?: number
          last_visit_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          daili_id?: number | null
          goods_id?: number | null
          visit_count?: number
          last_visit_at?: string
          created_at?: string
          updated_at?: string
        }
      }
      options: {
        Row: {
          id: number
          key: string
          value: string | null
          description: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          key: string
          value?: string | null
          description?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          key?: string
          value?: string | null
          description?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

