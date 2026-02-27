import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export interface ProfileData {
    github_url: string;
    linkedin_url: string;
    email: string;
    location: string;
    hero_title: string;
    hero_subtitle: string;
    about_text: string;
    resume_url: string;
}

const defaults: ProfileData = {
    github_url: "",
    linkedin_url: "",
    email: "",
    location: "",
    hero_title: "João Victor Serra Silva",
    hero_subtitle: "Electrical Engineering | AI & Embedded Systems Developer",
    about_text: "",
    resume_url: "",
};

export function useProfile() {
    const [profile, setProfile] = useState<ProfileData>(defaults);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const fetch = async () => {
            const { data } = await supabase.from("profile").select("*").limit(1).single();
            if (data) {
                setProfile({
                    github_url: data.github_url || "",
                    linkedin_url: data.linkedin_url || "",
                    email: data.email || "",
                    location: data.location || "",
                    hero_title: data.hero_title || defaults.hero_title,
                    hero_subtitle: data.hero_subtitle || defaults.hero_subtitle,
                    about_text: data.about_text || "",
                    resume_url: data.resume_url || "",
                });
            }
            setLoaded(true);
        };
        fetch();
    }, []);

    return { profile, loaded };
}
