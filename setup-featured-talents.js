import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, orderBy, query, getDocs } from 'firebase/firestore';

// Configuration Firebase (remplacez par vos propres clés)
const firebaseConfig = {
  apiKey: "AIzaSyBqXqXqXqXqXqXqXqXqXqXqXqXqXqXqXqXq",
  authDomain: "prodtalent.firebaseapp.com",
  projectId: "prodtalent",
  storageBucket: "prodtalent.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};

// Initialiser Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const featuredTalents = [
  {
    name: "Amadou Diallo",
    role: "Développeur Full Stack",
    quote: "La technologie est l'art de transformer les idées en réalité.",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    order: 1
  },
  {
    name: "Fatou Ndiaye",
    role: "Data Scientist",
    quote: "Les données sont le nouveau pétrole de l'économie numérique.",
    photoUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
    order: 2
  },
  {
    name: "Moussa Ba",
    role: "UX Designer",
    quote: "L'expérience utilisateur est au cœur de toute innovation réussie.",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    order: 3
  }
];

async function setupFeaturedTalents() {
  try {
    console.log('🚀 Début de la configuration des talents mis en avant...');
    
    // Vérifier s'il y a déjà des talents
    const existingTalents = await getDocs(query(collection(db, 'featured-talents'), orderBy('order')));
    
    if (!existingTalents.empty) {
      console.log('⚠️  Des talents existent déjà. Voulez-vous les remplacer ? (y/n)');
      // Pour l'automatisation, on continue
    }
    
    // Ajouter les talents
    for (const talent of featuredTalents) {
      const docRef = await addDoc(collection(db, 'featured-talents'), talent);
      console.log(`✅ Talent ajouté: ${talent.name} (ID: ${docRef.id})`);
    }
    
    console.log('🎉 Configuration des talents mis en avant terminée !');
    console.log('📝 Vous pouvez maintenant gérer ces talents via: /admin/featured-talents');
    
  } catch (error) {
    console.error('❌ Erreur lors de la configuration:', error);
  }
}

// Exécuter le script
setupFeaturedTalents();
