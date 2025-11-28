import { supabase } from "../config/supabaseClient.js";

export const ReviewModel = {
  async getAll() {
    const { data, error } = await supabase.from("reviews").select("*");
    if (error) throw error;
    return data;
  },
  async create(payload) {
    const { data, error } = await supabase.from("reviews").insert([payload]).select().single();
    if (error) throw error;
    return data;
  }
};