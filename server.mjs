import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json({limit:"1mb"}));
app.use(express.static("public"));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function brief(d){
return `Tu es le producteur, auteur-compositeur et directeur artistique de DJ versioNé.
Crée une chanson originale à partir de ce brief. Respecte les phrases obligatoires mot pour mot.

TYPE: ${d.creation_type}
IDÉE: ${d.idea || "À développer"}
CHANTEUR: ${d.singer}; DESTINATAIRE: ${d.recipient}; PERSONNE: ${d.person || "non précisée"}; POINT DE VUE: ${d.pov}
THÈME: ${d.theme}; MESSAGE: ${d.message || "à déduire"}; PHRASE OBLIGATOIRE: ${d.mandatory || "aucune"}
ÉMOTION: ${d.emotion}; LIBERTÉ: ${d.freedom}
LANGUE: ${d.language}; ÉCRITURE: ${d.writing}; PHRASES: ${d.sentence}; RÉPÉTITION: ${d.repetition}
À ÉVITER DANS LES PAROLES: ${d.lyrics_avoid || "rien de plus"}
GENRE: ${d.genre}; INFLUENCE: ${d.secondary_style || "aucune"}; BPM: ${d.bpm || "à choisir"}
AMBIANCE: ${d.music_effect || "adaptée"}; INSTRUMENTS: ${d.instruments || "à choisir"}; ÉVOLUTION: ${d.evolution}
VOIX: ${d.voice_gender}; ARTISTE/IDENTITÉ: ${d.artist || "non précisé"}; REGISTRE: ${d.register}
TEXTURE: ${d.texture || "naturelle"}; INTERPRÉTATION: ${d.delivery || "adaptée"}; RÉVERBÉRATION: ${d.reverb}
INTERDICTIONS VOCALES: ${d.voice_avoid || "aucune"}
DURÉE: ${d.duration}; STRUCTURE: ${d.structure || d.structure_mode}; REFRAINS: ${d.choruses}; RÉPÉTITIONS/REFRAIN: ${d.chorus_reps}
HOOK: ${d.hook || d.mandatory || "à créer"}
UNIVERS: ${d.universe || "à définir"}; PUBLIC: ${d.audience || "international"}; CONTEXTE: ${d.context || "général"}
RÉFÉRENCE DE DIRECTION: ${d.reference || "aucune"}; OBJECTIF: ${d.objective}; AMBITION: ${d.ambition}
PLATEFORME CIBLE: ${d.platform}; FORMAT: ${d.output}; LANGUE DU PROMPT TECHNIQUE: ${d.prompt_language}
MODE D'OPTIMISATION: ${d.producer}

Avant d'écrire, résous silencieusement les contradictions secondaires sans toucher aux éléments verrouillés.
Retourne dans cet ordre:
1. TITRE
2. HOOK
3. PAROLES COMPLÈTES avec sections clairement balisées
4. DIRECTION MUSICALE
5. PROMPT MUSICAL prêt pour ${d.platform}
6. PROMPT VOCAL
7. EXTRAIT COURT recommandé pour réseaux sociaux
Ne copie pas une chanson existante ni le style exact d'un artiste vivant.`;
}

app.post("/api/generate", async (req,res)=>{
 try{
   if(!process.env.OPENAI_API_KEY) return res.status(500).json({error:"OPENAI_API_KEY n'est pas configurée sur le serveur."});
   const response=await client.responses.create({
     model: process.env.OPENAI_MODEL || "gpt-5.5",
     input: brief(req.body)
   });
   res.json({result:response.output_text});
 }catch(err){
   console.error(err);
   res.status(500).json({error:err?.message || "La génération a échoué."});
 }
});

const port=process.env.PORT || 3000;
app.listen(port,()=>console.log(`DJ versioNé Fábrica de Hits: http://localhost:${port}`));
