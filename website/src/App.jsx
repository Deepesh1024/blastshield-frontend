import './index.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ProblemSection from './components/ProblemSection'
import HowItWorksSection from './components/HowItWorksSection'
import BlastReportSection from './components/BlastReportSection'
import GitHubMergeGuardSection from './components/GitHubMergeGuardSection'
import OpenSourceSection from './components/OpenSourceSection'
import ReviewsSection from './components/ReviewsSection'
import TryItLiveSection from './components/TryItLiveSection'
import ArchitectureSection from './components/ArchitectureSection'
import FinalCTASection from './components/FinalCTASection'
import AvatarOverlay from './components/AvatarOverlay'

export default function App() {
  return (
    <div className="min-h-screen bg-surface text-text-primary">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <BlastReportSection />
      <GitHubMergeGuardSection />
      <OpenSourceSection />
      <ReviewsSection />
      <TryItLiveSection />
      <ArchitectureSection />
      <FinalCTASection />
      <AvatarOverlay />
    </div>
  )
}
