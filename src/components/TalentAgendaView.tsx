import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { FirestoreService } from '../services/firestoreService';

interface TalentAgendaViewProps {
  onClose: () => void;
}

const TalentAgendaView: React.FC<TalentAgendaViewProps> = ({ onClose }) => {
  const { user } = useAuth();
  const [selectedCoach, setSelectedCoach] = useState('awa');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Données des coaches (pour l'instant juste Awa)
  const coaches = [
    { id: 'awa', name: 'Awa', role: 'Coach Principal' }
  ];

  // Créneaux horaires disponibles
  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  // Générer les dates disponibles (prochaines 4 semaines)
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 28; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      // Exclure les weekends
      if (date.getDay() !== 0 && date.getDay() !== 6) {
        dates.push(date.toISOString().split('T')[0]);
      }
    }
    return dates;
  };

  // Charger les disponibilités quand une date est sélectionnée
  useEffect(() => {
    if (selectedDate && selectedCoach) {
      loadCoachAvailabilities();
    }
  }, [selectedDate, selectedCoach]);

  const loadCoachAvailabilities = async () => {
    setIsLoading(true);
    try {
      // Pour l'instant, on simule des données
      // Plus tard, on chargera depuis Firestore
      const mockAvailabilities = [
        '09:30', '10:00', '10:30', '11:00', '11:30',
        '14:00', '14:30', '15:00', '15:30', '16:00'
      ];
      setAvailableSlots(mockAvailabilities);
    } catch (error) {
      console.error('Erreur lors du chargement des disponibilités:', error);
      setAvailableSlots([]);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const days = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'];
    const months = ['jan.', 'fév.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
    return `${days[date.getDay()]} ${date.getDate()} ${months[date.getMonth()]}`;
  };

  const handleSlotClick = (slot: string) => {
    // Pour l'instant, on affiche juste un message
    alert(`Réservation du créneau ${slot} avec ${selectedCoach} le ${formatDate(selectedDate)}`);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10000
    }}>
      <div style={{
        backgroundColor: '#111',
        borderRadius: 8,
        padding: 24,
        width: '90%',
        maxWidth: '800px',
        maxHeight: '90vh',
        overflow: 'auto',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
          paddingBottom: 16,
          borderBottom: '1px solid #333'
        }}>
          <h2 style={{ color: '#ffcc00', margin: 0 }}>Agenda de Coaching</h2>
          <button
            onClick={onClose}
            style={{
              backgroundColor: 'transparent',
              color: '#f5f5f7',
              border: '1px solid #666',
              borderRadius: 4,
              padding: '8px 16px',
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            ✕ Fermer
          </button>
        </div>

        {/* Sélection du coach */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ color: '#f5f5f7', display: 'block', marginBottom: 8 }}>
            Coach *
          </label>
          <select
            value={selectedCoach}
            onChange={(e) => setSelectedCoach(e.target.value)}
            style={{
              width: '100%',
              padding: 12,
              backgroundColor: '#333',
              color: '#f5f5f7',
              border: 'none',
              borderRadius: 8,
              fontSize: '14px'
            }}
          >
            {coaches.map(coach => (
              <option key={coach.id} value={coach.id}>
                {coach.name} - {coach.role}
              </option>
            ))}
          </select>
        </div>

        {/* Sélection de la date */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ color: '#f5f5f7', display: 'block', marginBottom: 8 }}>
            Date *
          </label>
          <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            style={{
              width: '100%',
              padding: 12,
              backgroundColor: '#333',
              color: '#f5f5f7',
              border: 'none',
              borderRadius: 8,
              fontSize: '14px'
            }}
          >
            <option value="">Sélectionnez une date</option>
            {getAvailableDates().map(date => (
              <option key={date} value={date}>
                {formatDate(date)}
              </option>
            ))}
          </select>
        </div>

        {/* Créneaux disponibles */}
        {selectedDate && (
          <div style={{ marginBottom: 20 }}>
            <h3 style={{ color: '#ffcc00', marginBottom: 16 }}>
              Créneaux disponibles *
            </h3>
            
            {isLoading ? (
              <div style={{ color: '#f5f5f7', textAlign: 'center', padding: 20 }}>
                Chargement des créneaux...
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
                gap: 8
              }}>
                {timeSlots.map(slot => {
                  const isAvailable = availableSlots.includes(slot);
                  return (
                    <button
                      key={slot}
                      onClick={() => isAvailable && handleSlotClick(slot)}
                      disabled={!isAvailable}
                      style={{
                        padding: '12px 8px',
                        backgroundColor: isAvailable ? '#ffcc00' : '#333',
                        color: isAvailable ? '#000' : '#666',
                        border: '1px solid',
                        borderColor: isAvailable ? '#ffcc00' : '#555',
                        borderRadius: 4,
                        cursor: isAvailable ? 'pointer' : 'not-allowed',
                        fontSize: '12px',
                        fontWeight: isAvailable ? 'bold' : 'normal',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        if (isAvailable) {
                          e.currentTarget.style.backgroundColor = '#e6b800';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (isAvailable) {
                          e.currentTarget.style.backgroundColor = '#ffcc00';
                        }
                      }}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Instructions */}
        <div style={{
          backgroundColor: '#1a1a1a',
          padding: 16,
          borderRadius: 4,
          border: '1px solid #333'
        }}>
          <h4 style={{ color: '#ffcc00', margin: '0 0 8px 0' }}>📋 Instructions :</h4>
          <ul style={{ color: '#f5f5f7', margin: 0, paddingLeft: 20 }}>
            <li>Sélectionnez un coach dans la liste</li>
            <li>Choisissez une date disponible</li>
            <li>Cliquez sur un créneau jaune pour réserver</li>
            <li>Les créneaux gris ne sont pas disponibles</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TalentAgendaView;
