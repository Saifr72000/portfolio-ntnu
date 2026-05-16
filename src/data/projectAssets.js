import airsenseHome from '../assets/airsense/Home.png';
import airsenseOverview from '../assets/airsense/overview.png';
import airsensePopup from '../assets/airsense/Pop up.png';
import jobpulseDashboard from '../assets/jobpulse/Dashboard.png';
import jobpulseCampaignStats from '../assets/jobpulse/campaignstats.png';
import jobpulseMediaLibrary from '../assets/jobpulse/Media library.png';
import jobpulseCampaignFeedback from '../assets/jobpulse/cmapaignfeedback.png';
import studifyOverview from '../assets/studify/Overview.png';
import studifyCreation from '../assets/studify/Creation.png';
import studifyQuestion from '../assets/studify/Question.png';
import studifyStats from '../assets/studify/Stats1.png';

export const projectAssets = {
  airsense: {
    hero: airsenseHome,
    heroAlt: 'AirSense indoor air quality dashboard',
    gallery: [airsenseHome, airsenseOverview, airsensePopup],
    galleryAlts: [
      'AirSense dashboard overview',
      'AirSense room detail view',
      'AirSense air quality detail popup',
    ],
  },
  jobpulse: {
    hero: jobpulseDashboard,
    heroAlt: 'JobPulse client dashboard',
    gallery: [jobpulseCampaignStats, jobpulseMediaLibrary, jobpulseCampaignFeedback],
    galleryAlts: [
      'JobPulse campaign performance statistics',
      'JobPulse media library',
      'JobPulse campaign feedback workflow',
    ],
  },
  'research-quiz': {
    hero: studifyOverview,
    heroAlt: 'Studify researcher dashboard overview',
    gallery: [studifyCreation, studifyQuestion, studifyStats],
    galleryAlts: [
      'Studify quiz creation interface',
      'Studify quiz question view',
      'Studify response statistics',
    ],
  },
};
