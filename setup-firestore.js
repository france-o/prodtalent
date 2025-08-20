// Script de configuration Firestore pour ProdTalent
// Ce script crée toutes les collections nécessaires avec des données d'exemple

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, addDoc, Timestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDiUUZ8T_gTAp7LdqPNnuFl9U7Gl7Ecfik",
  authDomain: "talents-tech-senegal.firebaseapp.com",
  projectId: "talents-tech-senegal",
  storageBucket: "talents-tech-senegal.firebasestorage.app",
  messagingSenderId: "759306069327",
  appId: "1:759306069327:web:f711a2b907537e9dead13a",
  measurementId: "G-0KNNCCGGEJ"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function setupFirestore() {
  console.log('🚀 Configuration de Firestore pour ProdTalent...');
  
  try {
    // 1. Créer des exemples de Talents
    console.log('👨‍💻 Création des exemples de Talents...');
    const talentsData = [
      {
        id: 'talent-1',
        email: 'john.doe@example.com',
        role: 'talent',
        displayName: 'John Doe',
        bio: 'Développeur Full-Stack passionné par les nouvelles technologies',
        skills: 'React, Node.js, TypeScript, MongoDB',
        linkedinUrl: 'https://linkedin.com/in/johndoe',
        githubUrl: 'https://github.com/johndoe',
        cvUrl: 'https://example.com/cv-john-doe.pdf',
        avatarUrl: 'https://via.placeholder.com/150',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      },
      {
        id: 'talent-2',
        email: 'jane.smith@example.com',
        role: 'talent',
        displayName: 'Jane Smith',
        bio: 'Développeuse Frontend spécialisée en UX/UI',
        skills: 'Vue.js, CSS, Figma, JavaScript',
        linkedinUrl: 'https://linkedin.com/in/janesmith',
        githubUrl: 'https://github.com/janesmith',
        cvUrl: 'https://example.com/cv-jane-smith.pdf',
        avatarUrl: 'https://via.placeholder.com/150',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      }
    ];

    for (const talent of talentsData) {
      await setDoc(doc(db, 'Talent', talent.id), talent);
      console.log(`✅ Talent créé: ${talent.displayName}`);
    }

    // 2. Créer des exemples de Recruteurs
    console.log('🏢 Création des exemples de Recruteurs...');
    const recruitersData = [
      {
        id: 'recruiter-1',
        email: 'hr@techcompany.com',
        role: 'recruteur',
        displayName: 'Tech Company HR',
        bio: 'Recruteur spécialisé dans les technologies web',
        companyName: 'Tech Company',
        companySize: '50-200',
        industry: 'Technology',
        linkedinUrl: 'https://linkedin.com/company/techcompany',
        avatarUrl: 'https://via.placeholder.com/150',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      },
      {
        id: 'recruiter-2',
        email: 'recruitment@startup.com',
        role: 'recruteur',
        displayName: 'Startup Recruiter',
        bio: 'Recruteur pour startup innovante',
        companyName: 'Innovation Startup',
        companySize: '10-50',
        industry: 'Fintech',
        linkedinUrl: 'https://linkedin.com/company/startup',
        avatarUrl: 'https://via.placeholder.com/150',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      }
    ];

    for (const recruiter of recruitersData) {
      await setDoc(doc(db, 'Recruteur', recruiter.id), recruiter);
      console.log(`✅ Recruteur créé: ${recruiter.displayName}`);
    }

    // 3. Créer des exemples de Coaches
    console.log('🎯 Création des exemples de Coaches...');
    const coachesData = [
      {
        id: 'coach-1',
        email: 'coach@career.com',
        role: 'coach',
        displayName: 'Marie Dubois',
        bio: 'Coach en développement de carrière spécialisée en tech',
        specialization: 'Développement de carrière, CV, Entretiens',
        experience: '10+ ans',
        linkedinUrl: 'https://linkedin.com/in/mariedubois',
        avatarUrl: 'https://via.placeholder.com/150',
        hourlyRate: 80,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      },
      {
        id: 'coach-2',
        email: 'mentor@tech.com',
        role: 'coach',
        displayName: 'Pierre Martin',
        bio: 'Mentor technique et coach en leadership',
        specialization: 'Leadership technique, Architecture logicielle',
        experience: '15+ ans',
        linkedinUrl: 'https://linkedin.com/in/pierremartin',
        avatarUrl: 'https://via.placeholder.com/150',
        hourlyRate: 100,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      }
    ];

    for (const coach of coachesData) {
      await setDoc(doc(db, 'Coach', coach.id), coach);
      console.log(`✅ Coach créé: ${coach.displayName}`);
    }

    // 4. Créer des exemples d'offres d'emploi
    console.log('💼 Création des exemples d\'offres d\'emploi...');
    const jobsData = [
      {
        title: 'Développeur Full-Stack React/Node.js',
        company: 'Tech Company',
        location: 'Dakar, Sénégal',
        type: 'fulltime',
        salary: '800,000 - 1,200,000 FCFA',
        description: 'Nous recherchons un développeur Full-Stack expérimenté...',
        requirements: 'React, Node.js, MongoDB, 3+ ans d\'expérience',
        recruiterId: 'recruiter-1',
        status: 'active',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      },
      {
        title: 'Développeuse Frontend Vue.js',
        company: 'Innovation Startup',
        location: 'Remote',
        type: 'fulltime',
        salary: '600,000 - 900,000 FCFA',
        description: 'Startup fintech recherche une développeuse Frontend...',
        requirements: 'Vue.js, CSS, JavaScript, 2+ ans d\'expérience',
        recruiterId: 'recruiter-2',
        status: 'active',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      }
    ];

    for (const job of jobsData) {
      await addDoc(collection(db, 'Jobs'), job);
      console.log(`✅ Offre d'emploi créée: ${job.title}`);
    }

    // 5. Créer des exemples de candidatures
    console.log('📝 Création des exemples de candidatures...');
    const applicationsData = [
      {
        jobId: 'job-1',
        talentId: 'talent-1',
        recruiterId: 'recruiter-1',
        status: 'pending',
        coverLetter: 'Je suis très intéressé par ce poste...',
        cvUrl: 'https://example.com/cv-john-doe.pdf',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      },
      {
        jobId: 'job-2',
        talentId: 'talent-2',
        recruiterId: 'recruiter-2',
        status: 'reviewed',
        coverLetter: 'Mon expérience en Vue.js correspond parfaitement...',
        cvUrl: 'https://example.com/cv-jane-smith.pdf',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      }
    ];

    for (const application of applicationsData) {
      await addDoc(collection(db, 'Applications'), application);
      console.log(`✅ Candidature créée pour: ${application.talentId}`);
    }

    // 6. Créer des exemples de messages
    console.log('💬 Création des exemples de messages...');
    const messagesData = [
      {
        senderId: 'recruiter-1',
        receiverId: 'talent-1',
        senderRole: 'recruteur',
        receiverRole: 'talent',
        content: 'Bonjour John, votre profil nous intéresse beaucoup...',
        isRead: false,
        createdAt: Timestamp.now()
      },
      {
        senderId: 'talent-1',
        receiverId: 'recruiter-1',
        senderRole: 'talent',
        receiverRole: 'recruteur',
        content: 'Merci pour votre message, je suis disponible pour un entretien...',
        isRead: true,
        createdAt: Timestamp.now()
      }
    ];

    for (const message of messagesData) {
      await addDoc(collection(db, 'Messages'), message);
      console.log(`✅ Message créé entre ${message.senderId} et ${message.receiverId}`);
    }

    // 7. Créer des exemples de disponibilités des coaches
    console.log('📅 Création des exemples de disponibilités des coaches...');
    const availabilitiesData = [
      {
        coachId: 'coach-1',
        date: '2024-01-20',
        timeSlots: ['09:00', '10:00', '14:00', '15:00'],
        isAvailable: true,
        createdAt: Timestamp.now()
      },
      {
        coachId: 'coach-2',
        date: '2024-01-21',
        timeSlots: ['11:00', '12:00', '16:00', '17:00'],
        isAvailable: true,
        createdAt: Timestamp.now()
      }
    ];

    for (const availability of availabilitiesData) {
      await addDoc(collection(db, 'CoachAvailabilities'), availability);
      console.log(`✅ Disponibilité créée pour coach ${availability.coachId}`);
    }

    // 8. Créer des exemples de rendez-vous
    console.log('📋 Création des exemples de rendez-vous...');
    const appointmentsData = [
      {
        coachId: 'coach-1',
        talentId: 'talent-1',
        date: '2024-01-20',
        time: '14:00',
        duration: 60,
        status: 'confirmed',
        notes: 'Session de coaching sur le développement de carrière',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      },
      {
        coachId: 'coach-2',
        talentId: 'talent-2',
        date: '2024-01-21',
        time: '11:00',
        duration: 60,
        status: 'pending',
        notes: 'Mentorat technique sur l\'architecture logicielle',
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      }
    ];

    for (const appointment of appointmentsData) {
      await addDoc(collection(db, 'Appointments'), appointment);
      console.log(`✅ Rendez-vous créé entre coach ${appointment.coachId} et talent ${appointment.talentId}`);
    }

    console.log('🎉 Configuration Firestore terminée avec succès !');
    console.log('📋 Collections créées :');
    console.log('  - Talent (2 exemples)');
    console.log('  - Recruteur (2 exemples)');
    console.log('  - Coach (2 exemples)');
    console.log('  - Jobs (2 exemples)');
    console.log('  - Applications (2 exemples)');
    console.log('  - Messages (2 exemples)');
    console.log('  - CoachAvailabilities (2 exemples)');
    console.log('  - Appointments (2 exemples)');

  } catch (error) {
    console.error('❌ Erreur lors de la configuration:', error);
  }
}

// Exécuter la configuration
setupFirestore();
