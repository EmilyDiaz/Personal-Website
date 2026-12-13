import { ComboBox, Label } from '@trussworks/react-uswds'
import '@uswds/uswds/css/uswds.css'
import '@trussworks/react-uswds/lib/index.css'
import { useEffect, useRef, useState } from 'react'
import avatarSprite from '../../../Images/avatars for mentorapp.png'
import '../powerapp-demo.css'

const assignmentDirectory = [
  { name: 'Avery Morgan', role: 'Product Designer', relationship: 'Advisor' },
  { name: 'Cameron Park', role: 'UX Researcher', relationship: 'Advisor' },
  { name: 'Quinn Taylor', role: 'Design Systems Specialist', relationship: 'Advisee' },
  { name: 'Jamie Rivera', role: 'Accessibility Strategist', relationship: 'Advisee' },
]

function getAssignableRelationships(personnelType) {
  if (personnelType === 'Both') return ['Advisor', 'Advisee']
  if (personnelType === 'Advisor') return ['Advisee']
  if (personnelType === 'Advisee') return ['Advisor']
  return []
}

const profileFields = ['role', 'level', 'personnelType', 'likes', 'skills']
const badgeSymbols = ['✦', '↗', '✓', '◎', '⚑', '▤']
const levelTitles = {
  1: 'Pixel Pusher',
  2: 'Journey Mapper',
  3: 'Information Architect',
  4: 'UI Specialist',
  5: 'UX Wizard',
}
const maxLevel = 5
const startingXpRequirement = 30
const xpRequirementIncreasePerLevel = 15
const skillPointBudgets = {
  1: 3,
  2: 7,
  3: 12,
  4: 18,
  5: 25,
}
const avatarUnlockCounts = {
  1: 4,
  2: 6,
  3: 9,
  4: 13,
  5: 16,
}

const initialProfileForm = {
  name: 'Emily Diaz',
  role: '',
  level: '',
  personnelType: '',
  likes: '',
  dislikes: '',
  skills: '',
  avatar: 1,
}

const initialSkillPoints = [
  { name: 'Teamwork', points: 0 },
  { name: 'UI Design', points: 0 },
  { name: 'UX Research', points: 0 },
  { name: 'Design Systems', points: 0 },
  { name: 'Leadership', points: 0 },
]

const badgeGallery = [
  { name: 'Humble Beginnings', description: 'Have your first session', icon: 'trophy', unlockedOn: '09/15/2025' },
  { name: 'Rising Star', description: 'Have 3 different advisees book you', icon: 'star', unlockedOn: '12/10/2025', personnelType: 'Advisor' },
  { name: 'Overachiever', description: 'Complete 10 sessions', icon: 'mentor', unlockedOn: '08/22/2025' },
  { name: 'Prom Queen', description: 'Have 5 different advisees book you', icon: 'crown', unlockedOn: '11/01/2025', personnelType: 'Advisor' },
  { name: 'Early Riser', description: 'Have a session at 8:00 A.M', icon: 'coffee', unlockedOn: '01/08/2026' },
  { name: '????', description: 'Have more than one meeting with the one advisee', personnelType: 'Advisor' },
  { name: '????', description: 'Have more than one meeting with the one advisor', personnelType: 'Advisee' },
  { name: '????', description: 'Have more than one meeting with more than one advisee', personnelType: 'Advisor' },
  { name: '????', description: 'Have more than one meeting with more than one advisor', personnelType: 'Advisee' },
  { name: '????', description: 'Have a session at 5:00 P.M' },
  { name: '????', description: 'Get kudos from a advisee', personnelType: 'Advisor' },
  { name: '????', description: 'Get kudos from more than one advisee', personnelType: 'Advisor' },
]

function getBadgesForPersonnelType(personnelType) {
  return badgeGallery.filter((badge) => (
    !badge.personnelType
    || personnelType === 'Both'
    || badge.personnelType === personnelType
  ))
}

const avatarNames = {
  1: 'Punk Rocker',
  2: 'Sk8tr Penguin',
  3: 'Shades',
  4: 'Study Skull',
  5: 'Frost Viking',
  6: 'Suspicious Cat',
  7: 'Shiba Inu',
  8: 'Fish',
  9: 'Kung Fu Koala',
  10: 'Wizard',
  11: 'Welder',
  12: 'Flower Astro',
  13: 'Prince Frog',
  14: 'ScareCrow',
  15: 'Dragon',
  16: 'Men in Black'
}
const avatarOptions = Array.from({ length: 16 }, (_, index) => {
  const variant = index + 1
  return { variant, name: avatarNames[variant] || `Avatar ${variant}` }
})
const onboardingAvatars = avatarOptions.slice(0, avatarUnlockCounts[1])

function getXpRequirementForNextLevel(level) {
  return startingXpRequirement + ((level - 1) * xpRequirementIncreasePerLevel)
}

function getUnlockedAvatars(level) {
  const safeLevel = Math.min(maxLevel, Math.max(1, Number(level) || 1))
  return avatarOptions.slice(0, avatarUnlockCounts[safeLevel])
}

function getAvatarsUnlockedAtLevel(level) {
  const previousCount = avatarUnlockCounts[level - 1]
  return avatarOptions.slice(previousCount, avatarUnlockCounts[level])
}

function getSkillPointBudget(level) {
  const safeLevel = Math.min(maxLevel, Math.max(1, Number(level) || 1))
  return skillPointBudgets[safeLevel]
}

const assignmentRoleLevels = ['Associate', 'Mid-level', 'Senior', 'Lead', 'Principal']
const assignmentLikes = ['dogs', 'live music', 'hiking', 'reading', 'coffee', 'travel']
const assignmentDislikes = ['traffic', 'loud chewing', 'cold weather', 'long meetings', 'clutter']

function getRandomInteger(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function getRandomItem(items) {
  return items[getRandomInteger(0, items.length - 1)]
}

function getRandomSubset(items, minCount, maxCount) {
  const shuffledItems = [...items]
  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const swapIndex = getRandomInteger(0, index)
    const item = shuffledItems[index]
    shuffledItems[index] = shuffledItems[swapIndex]
    shuffledItems[swapIndex] = item
  }

  const count = getRandomInteger(minCount, Math.min(maxCount, shuffledItems.length))
  return shuffledItems.slice(0, count)
}

const mockAssignmentPeople = assignmentDirectory.map((person) => {
  const level = getRandomInteger(1, maxLevel)

  return {
    ...person,
    roleLevel: getRandomItem(assignmentRoleLevels),
    level,
    title: levelTitles[level],
    likes: getRandomItem(assignmentLikes),
    dislikes: getRandomItem(assignmentDislikes),
    skills: initialSkillPoints.map(({ name }) => [name, getRandomInteger(0, 5)]),
    badges: getRandomSubset(
      getBadgesForPersonnelType(person.relationship)
        .filter((badge) => badge.icon)
        .map(({ name }) => name),
      1,
      4,
    ),
    avatar: getRandomItem(getUnlockedAvatars(level)).variant,
  }
})

function PixelAvatar({ variant, label, size = 56 }) {
  const spriteIndex = (variant - 1) % 16
  const column = spriteIndex % 4
  const row = Math.floor(spriteIndex / 4)

  return (
    <span
      className="powerapp-avatar"
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : 'true'}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundImage: `url("${avatarSprite}")`,
        backgroundSize: `${size * 4}px ${size * 4}px`,
        backgroundPosition: `-${column * size}px -${row * size}px`,
      }}
    />
  )
}

function LockedAvatarOption({ className, unlockLevel = 2 }) {
  return (
    <button className={className} type="button" aria-disabled="true">
      <span aria-hidden="true">?</span>
      <span>Unlock at Level {unlockLevel}</span>
    </button>
  )
}

function BadgeIcon({ type }) {
  const icon = {
    curious: (
      <>
        <path d="M12 3.5a6.5 6.5 0 0 0-4 11.6V18h8v-2.9a6.5 6.5 0 0 0-4-11.6Z" />
        <path d="M9.5 21h5M9 10.5c1.7 0 1.7-2 3.3-2s1.7 2 3.4 2" />
      </>
    ),
    creator: (
      <>
        <path d="M5 3.5h9l5 5V20H5z" />
        <path d="M14 3.5V9h5M8 14l5-5 2 2-5 5-3 1z" />
      </>
    ),
    goal: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="m7.5 9 1.5 1.5L12 7.5M13.5 9H17M7.5 15l1.5 1.5 3-3M13.5 15H17" />
      </>
    ),
    collaborator: (
      <>
        <path d="M3.5 8 12 14l8.5-6v10.5H3.5z" />
        <path d="M3.5 8 12 14l8.5-6M13.5 4h6v6M19.5 4 12 11.5" />
      </>
    ),
    trophy: (
      <>
        <path d="M8 5h8v4a4 4 0 0 1-8 0V5ZM8 7H5a3 3 0 0 0 3 4m8-4h3a3 3 0 0 1-3 4M12 13v4m-3 3h6m-5-3h4" />
      </>
    ),
    star: (
      <path
        d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"
        fill="currentColor"
        stroke="none"
      />
    ),
    mentor: (
      <>
        <path d="M5 8c0-2 3-4 7-4s7 2 7 4v6c0 3-3 6-7 6s-7-3-7-6V8Z" />
        <path d="M5 9c2-1 4-1 7 0 3-1 5-1 7 0M9 13h.01M15 13h.01M9 17c2 1 4 1 6 0" />
      </>
    ),
    crown: (
      <>
        <path d="m4 8 4 4 4-7 4 7 4-4-2 10H6L4 8Z" />
        <path d="M6 21h12" />
      </>
    ),
    coffee: (
      <>
        <path d="M4 8h13v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm13 2h2a2 2 0 0 1 0 4h-2M7 4c1 1 1 2 0 3m4-3c1 1 1 2 0 3m4-3c1 1 1 2 0 3" />
      </>
    ),
  }[type]

  return (
    <svg
      className="powerapp-badge-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon}
    </svg>
  )
}

function SkillIcon({ name }) {
  const icon = {
    Teamwork: (
      <>
        <circle cx="8" cy="7" r="2.4" />
        <path d="M3.5 16c.4-2.6 1.9-4 4.5-4s4.1 1.4 4.5 4M16 5.5a2 2 0 1 1 0 4M15 12c2.1 0 3.4 1.2 3.8 3.4" />
      </>
    ),
    'UI Design': (
      <>
        <path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.5-3.3 1.4 1.4 0 0 1 1.1-2.3H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z" />
        <circle cx="7.5" cy="10" r="1" />
        <circle cx="10.5" cy="6.8" r="1" />
        <circle cx="15" cy="7.5" r="1" />
      </>
    ),
    'UX Research': (
      <>
        <circle cx="10" cy="10" r="6" />
        <path d="m14.5 14.5 5 5M7 11l2-2 2 1 2-3" />
      </>
    ),
    'Design Systems': (
      <>
        <rect x="3" y="4" width="8" height="7" rx="1" />
        <rect x="13" y="4" width="8" height="4" rx="1" />
        <rect x="13" y="10" width="8" height="10" rx="1" />
        <rect x="3" y="13" width="8" height="7" rx="1" />
      </>
    ),
    Leadership: (
      <>
        <path d="M5 4h14l-1.5 8h-11zM8 12l-2 4h12l-2-4M12 16v4M9 20h6" />
        <path d="M5 6H2v3c0 2 1.5 3 4 3M19 6h3v3c0 2-1.5 3-4 3" />
      </>
    ),
  }[name]

  return (
    <svg
      className="powerapp-skill-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon}
    </svg>
  )
}

function AppHeader({ profile, showFeedback, onLeaveFeedback }) {
  return (
    <header className="powerapp-topbar">
      <p className="powerapp-brand">X&amp;D Dashboard</p>
      <div className="powerapp-topbar-actions">
        {showFeedback && (
          <button className="powerapp-feedback-button" type="button" onClick={onLeaveFeedback}>
            Leave feedback
          </button>
        )}
        <div className="powerapp-avatar-display">
          <PixelAvatar
            variant={profile.avatar || 1}
            label={`${profile.name}'s avatar`}
            size={34}
          />
        </div>
      </div>
    </header>
  )
}

function Dashboard({
  profile,
  aboutDraft,
  aboutSaved,
  goals,
  newGoal,
  goalError,
  xpEarned,
  skillPoints,
  skillsSaved,
  onAboutChange,
  onSaveAbout,
  onGoalChange,
  onAddGoal,
  onToggleGoal,
  onRemoveGoal,
  onSkillPointChange,
  onSaveSkills,
  onOpenBadgeGallery,
  onSelectAvatar,
  onOpenAssignments,
  assignments,
  onLevelUp,
}) {
  const [avatarDialogOpen, setAvatarDialogOpen] = useState(false)
  const [selectedAvatar, setSelectedAvatar] = useState(Number(profile.avatar) || 1)
  const [levelUpDetails, setLevelUpDetails] = useState(null)
  const avatarDialogRef = useRef(null)
  const levelUpDialogRef = useRef(null)
  const currentLevel = Math.min(maxLevel, Math.max(1, Number(profile.level) || 1))
  const remainingSkillPoints = Math.max(
    0,
    getSkillPointBudget(currentLevel) - skillPoints.reduce((total, skill) => total + skill.points, 0),
  )
  const xpRequirement = currentLevel < maxLevel
    ? getXpRequirementForNextLevel(currentLevel)
    : getXpRequirementForNextLevel(maxLevel - 1)
  const xpNeeded = currentLevel < maxLevel ? Math.max(0, xpRequirement - xpEarned) : 0
  const xpProgress = currentLevel === maxLevel
    ? 100
    : Math.min(100, (xpEarned / xpRequirement) * 100)
  const assignmentCounts = {
    Advisor: assignments.filter((assignment) => assignment.relationship === 'Advisor').length,
    Advisee: assignments.filter((assignment) => assignment.relationship === 'Advisee').length,
  }
  const assignableRelationships = getAssignableRelationships(profile.personnelType)
  const assignmentSummary = profile.personnelType === 'Both'
    ? `Advisors: ${assignmentCounts.Advisor} · Advisees: ${assignmentCounts.Advisee}`
    : `${assignableRelationships[0]}s: ${assignmentCounts[assignableRelationships[0]]}`
  const availableBadges = getBadgesForPersonnelType(profile.personnelType)
  const dashboardBadges = availableBadges.filter((badge) => badge.icon)

  useEffect(() => {
    const dialog = avatarDialogRef.current
    if (!dialog) return

    if (avatarDialogOpen && !dialog.open) dialog.showModal()
    if (!avatarDialogOpen && dialog.open) dialog.close()
  }, [avatarDialogOpen])

  useEffect(() => {
    const dialog = levelUpDialogRef.current
    if (!dialog) return

    if (levelUpDetails && !dialog.open) dialog.showModal()
    if (!levelUpDetails && dialog.open) dialog.close()
  }, [levelUpDetails])

  function openAvatarDialog() {
    setSelectedAvatar(Number(profile.avatar) || 1)
    setAvatarDialogOpen(true)
  }

  function saveAvatar() {
    onSelectAvatar(selectedAvatar)
    setAvatarDialogOpen(false)
  }

  return (
    <main className="powerapp-content powerapp-landing">
      <section className="powerapp-landing-summary-grid" aria-label="Dashboard summary">
        <article className="powerapp-panel powerapp-landing-summary-card">
          <div className="powerapp-card-heading">
            <h1>Assignments</h1>
            <button className="powerapp-link-button" type="button" onClick={onOpenAssignments}>
              View assignments
            </button>
          </div>
          <p className="powerapp-summary-metric">{assignmentSummary}</p>
        </article>

        <article className="powerapp-panel powerapp-landing-summary-card">
          <h2>Sessions Completed</h2>
          <p className="powerapp-summary-metric">1 session(s) this quarter</p>
          <p className="powerapp-summary-secondary">0 session(s) this week</p>
        </article>

        <article className="powerapp-panel powerapp-landing-summary-card">
          <div className="powerapp-card-heading">
            <h2>Badges</h2>
            <button
              className="powerapp-link-button"
              type="button"
              onClick={onOpenBadgeGallery}
            >
              View badge gallery
            </button>
          </div>
          <p className="powerapp-summary-metric">
            {dashboardBadges.length}/{availableBadges.length} badges unlocked
          </p>
          <div
            className="powerapp-landing-badges"
            aria-label={`${dashboardBadges.length} of ${availableBadges.length} badges earned`}
          >
            {dashboardBadges.map((badge) => (
              <span className="powerapp-landing-badge" title={badge.name} key={badge.name}>
                <BadgeIcon type={badge.icon} />
              </span>
            ))}
          </div>
        </article>
      </section>

      <section className="powerapp-landing-main-grid" aria-label="Profile and About Me">
        <article className="powerapp-panel powerapp-landing-profile-panel">
          <div className="powerapp-landing-avatar-wrap">
            <PixelAvatar
              variant={profile.avatar || 1}
              label={`${profile.name}'s avatar`}
              size={112}
            />
            <button className="powerapp-link-button" type="button" onClick={openAvatarDialog}>
              Change avatar
            </button>
          </div>
          <div className="powerapp-level-details">
            <p className="powerapp-eyebrow" id="current-level-title">Current Level &amp; Title</p>
            <h2>{currentLevel}-{levelTitles[currentLevel]}</h2>
            <p className="powerapp-xp-copy">
              {currentLevel === maxLevel
                ? 'Maximum level reached.'
                : `${xpEarned} XP earned / ${xpNeeded} XP needed for next level`}
            </p>
            <div
              className="powerapp-xp-track"
              role="progressbar"
              aria-label={currentLevel === maxLevel ? 'Experience points progression' : 'Experience points to next level'}
              aria-valuemin="0"
              aria-valuemax={xpRequirement}
              aria-valuenow={currentLevel === maxLevel ? xpRequirement : Math.min(xpRequirement, xpEarned)}
            >
              <span style={{ width: `${xpProgress}%` }} />
            </div>
            {xpNeeded === 0 && currentLevel < maxLevel && (
              <button
                className="powerapp-compact-button powerapp-level-up-button"
                type="button"
                onClick={() => {
                  const details = onLevelUp()
                  if (details) setLevelUpDetails(details)
                }}
              >
                Level Up!
              </button>
            )}
            <p className="powerapp-level-note">Earn new avatars and skill points when leveling.</p>
          </div>
        </article>

        <article className="powerapp-panel powerapp-landing-about-panel">
          <div className="powerapp-landing-panel-heading">
            <h2>About Me</h2>
            <div className="powerapp-save-actions">
              <button className="powerapp-compact-button" type="button" onClick={onSaveAbout}>
                Save changes
              </button>
              <p
                className="powerapp-save-status powerapp-save-confirmation"
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                {aboutSaved && (
                  <>
                    <span className="powerapp-save-confirmation__check" aria-hidden="true">✓</span>
                    Changes saved.
                  </>
                )}
              </p>
            </div>
          </div>
          <label className="powerapp-about-field" htmlFor="powerapp-likes">
            <span>Likes:</span>
            <textarea
              id="powerapp-likes"
              value={aboutDraft.likes}
              onChange={(event) => onAboutChange('likes', event.target.value)}
            />
          </label>
          <label className="powerapp-about-field" htmlFor="powerapp-dislikes">
            <span>Dislikes:</span>
            <textarea
              id="powerapp-dislikes"
              value={aboutDraft.dislikes}
              onChange={(event) => onAboutChange('dislikes', event.target.value)}
            />
          </label>
        </article>
      </section>

      <section className="powerapp-landing-bottom-grid" aria-label="Goals and skills">
        <article className="powerapp-panel powerapp-landing-goals-panel">
          <div className="powerapp-landing-panel-heading">
            <h2>Goals</h2>
          </div>
          <p className="powerapp-panel-instruction">
            Add up to 10 goals. Earn 15 XP points as you complete your goals.
          </p>
          <form className="powerapp-goal-form" onSubmit={onAddGoal}>
            <div className="powerapp-goal-form-field">
              <label className="powerapp-visually-hidden" htmlFor="powerapp-new-goal">New goal</label>
              {goalError && (
                <p className="powerapp-goal-error" id="powerapp-goal-error" role="alert">
                  {goalError}
                </p>
              )}
              <input
                id="powerapp-new-goal"
                type="text"
                value={newGoal}
                onChange={(event) => onGoalChange(event.target.value)}
                aria-invalid={goalError ? 'true' : undefined}
                aria-describedby={goalError ? 'powerapp-goal-error' : undefined}
                required
                maxLength={100}
              />
            </div>
            <button className="powerapp-compact-button" type="submit">Add goal</button>
          </form>
          <ul className="powerapp-goal-list">
            {goals.map((goal) => (
              <li className="powerapp-goal-item" key={goal.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={goal.completed}
                    onChange={() => onToggleGoal(goal.id)}
                  />
                  <span className={goal.completed ? 'is-complete' : ''}>{goal.text}</span>
                </label>
                <button
                  className="powerapp-goal-remove"
                  type="button"
                  onClick={() => onRemoveGoal(goal.id)}
                  aria-label={`Remove goal: ${goal.text}`}
                >
                  <svg
                    className="powerapp-trash-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </article>

        <article className="powerapp-panel powerapp-landing-skills-panel">
          <div className="powerapp-landing-panel-heading">
            <h2>Skills</h2>
            <div className="powerapp-save-actions">
              <button className="powerapp-compact-button" type="button" onClick={onSaveSkills}>
                Save changes
              </button>
              <p
                className="powerapp-save-status powerapp-save-confirmation"
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                {skillsSaved && (
                  <>
                    <span className="powerapp-save-confirmation__check" aria-hidden="true">✓</span>
                    Changes saved.
                  </>
                )}
              </p>
            </div>
          </div>
          <p className="powerapp-panel-instruction">
            <strong>{remainingSkillPoints}</strong>
            <span>skill points left to allocate.</span>
          </p>
          <ul className="powerapp-skill-point-list">
            {skillPoints.map((skill) => (
              <li key={skill.name}>
                <span className="powerapp-skill-name">
                  <SkillIcon name={skill.name} />
                  {skill.name}:
                </span>
                <span className="powerapp-skill-value">{skill.points}</span>
                <span className="powerapp-skill-controls">
                  <button
                    type="button"
                    onClick={() => {
                      if (skill.points > 0) onSkillPointChange(skill.name, -1)
                    }}
                    aria-disabled={skill.points === 0}
                    aria-label={`Remove one ${skill.name} skill point`}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (remainingSkillPoints > 0 && skill.points < 5) onSkillPointChange(skill.name, 1)
                    }}
                    aria-disabled={remainingSkillPoints === 0 || skill.points >= 5}
                    aria-label={`Add one ${skill.name} skill point`}
                  >
                    +
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </article>
      </section>
      <dialog
        className="powerapp-avatar-dialog"
        ref={avatarDialogRef}
        aria-labelledby="powerapp-avatar-dialog-title"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            setAvatarDialogOpen(false)
          }
        }}
        onCancel={() => setAvatarDialogOpen(false)}
        onClose={() => setAvatarDialogOpen(false)}
      >
        <section className="powerapp-panel powerapp-avatar-dialog__panel">
          <div className="powerapp-landing-panel-heading">
            <h2 id="powerapp-avatar-dialog-title">Change avatar</h2>
            <button
              className="powerapp-dialog-close"
              type="button"
              onClick={() => setAvatarDialogOpen(false)}
              aria-label="Close change avatar dialog"
            >
              ×
            </button>
          </div>
          <fieldset className="powerapp-avatar-picker">
            <legend>Choose an avatar</legend>
            <div className="powerapp-avatar-options powerapp-avatar-dialog__options">
              {getUnlockedAvatars(currentLevel).map(({ variant, name }) => (
                <button
                  className={selectedAvatar === variant ? 'powerapp-avatar-option is-selected' : 'powerapp-avatar-option'}
                  type="button"
                  key={variant}
                  aria-label={`Choose ${name}`}
                  aria-pressed={selectedAvatar === variant}
                  onClick={() => setSelectedAvatar(variant)}
                >
                  <PixelAvatar variant={variant} label="" size={48} />
                  <span>{name}</span>
                </button>
              ))}
              {currentLevel < maxLevel && (
                <LockedAvatarOption
                  className="powerapp-avatar-option powerapp-avatar-option--locked"
                  unlockLevel={currentLevel + 1}
                />
              )}
            </div>
          </fieldset>
          <div className="powerapp-form-actions">
            <button className="powerapp-button" type="button" onClick={saveAvatar}>
              Save avatar
            </button>
            <button
              className="powerapp-button powerapp-button--secondary"
              type="button"
              onClick={() => setAvatarDialogOpen(false)}
            >
              Cancel
            </button>
          </div>
        </section>
      </dialog>
      <dialog
        className="powerapp-level-up-dialog"
        ref={levelUpDialogRef}
        aria-labelledby="powerapp-level-up-title"
        onCancel={() => setLevelUpDetails(null)}
        onClose={() => setLevelUpDetails(null)}
      >
        {levelUpDetails && (
          <section className="powerapp-panel powerapp-level-up-dialog__panel">
            <div className="powerapp-landing-panel-heading">
              <h2 id="powerapp-level-up-title">Level Up!</h2>
              <button
                className="powerapp-dialog-close"
                type="button"
                onClick={() => setLevelUpDetails(null)}
                aria-label="Close level-up dialog"
              >
                ×
              </button>
            </div>
            <p className="powerapp-level-up-transition">
              <span>Level {levelUpDetails.fromLevel} - {levelUpDetails.fromTitle}</span>
              <span aria-hidden="true">→</span>
              <span>Level {levelUpDetails.toLevel} - {levelUpDetails.toTitle}</span>
            </p>
            <p className="powerapp-level-up-reward">
              <strong>Skill points gained:</strong> +{levelUpDetails.skillPointsGained}
            </p>
            <section className="powerapp-level-up-avatars" aria-label="Newly unlocked avatars">
              <h3>Avatars unlocked</h3>
              <ul>
                {levelUpDetails.unlockedAvatars.map(({ variant, name }) => (
                  <li key={variant}>
                    <PixelAvatar
                      variant={variant}
                      label={`${name}, unlocked at Level ${levelUpDetails.toLevel}`}
                      size={64}
                    />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </section>
            <div className="powerapp-form-actions">
              <button
                className="powerapp-button"
                type="button"
                onClick={() => setLevelUpDetails(null)}
              >
                Close
              </button>
            </div>
          </section>
        )}
      </dialog>
    </main>
  )
}

function BadgeGallery({ personnelType, onBack }) {
  const badges = getBadgesForPersonnelType(personnelType)
  const unlockedCount = badges.filter((badge) => badge.icon).length

  return (
    <main className="powerapp-content powerapp-badge-page">
      <button className="powerapp-back-button" type="button" onClick={onBack}>
        Back to dashboard
      </button>
      <section className="powerapp-panel powerapp-badges-panel" aria-labelledby="powerapp-badges-title">
        <h1 id="powerapp-badges-title">Badges</h1>
        <p className="powerapp-badges-count">
          {unlockedCount} out of {badges.length} badges unlocked
        </p>
        <p className="powerapp-badges-reward">Each badge completed earns you 10 points!</p>
        <ul className="powerapp-badge-list" aria-label="Badges available for your role">
          {badges.map((badge) => {
            const unlocked = Boolean(badge.icon)
            return (
              <li className="powerapp-badge-entry" key={badge.description}>
                <span className={`powerapp-badge-entry__icon${unlocked ? '' : ' is-locked'}`} aria-hidden="true">
                  {unlocked ? <BadgeIcon type={badge.icon} /> : '?'}
                </span>
                <span className="powerapp-badge-entry__name">{badge.name}</span>
                <span className="powerapp-badge-entry__description">{badge.description}</span>
                <span className="powerapp-badge-entry__status">
                  {badge.unlockedOn ? `Unlocked on ${badge.unlockedOn}` : ''}
                </span>
              </li>
            )
          })}
        </ul>
      </section>
    </main>
  )
}

function ProfileSetup({ form, onChange, onSelectAvatar, onSubmit, onBack, complete }) {
  const completion = Math.round(
    (profileFields.filter((field) => String(form[field]).trim()).length / profileFields.length) * 100,
  )

  return (
    <main className="powerapp-content powerapp-profile-page">
      <button className="powerapp-back-button" type="button" onClick={onBack}>
        Back to dashboard
      </button>
      <section className="powerapp-panel powerapp-profile-panel">
        <div className="powerapp-progress-heading">
          <label htmlFor="profile-progress">Profile setup</label>
          <span>{completion}% of profile setup completed</span>
        </div>
        <progress id="profile-progress" max="100" value={completion} />

        <div className="powerapp-welcome">
          <h1>Hello, {form.name}!</h1>
          <h2>Welcome to your X&amp;D Dashboard!</h2>
          <p>Set up your profile to help your advisor or advisee get to know you.</p>
        </div>

        <form className="powerapp-form" onSubmit={onSubmit}>
          <fieldset className="powerapp-avatar-picker">
            <legend>Choose an avatar</legend>
            <div className="powerapp-avatar-options">
              {Array.from({ length: 16 }, (_, index) => index + 1).map((avatar) => (
                <button
                  className={Number(form.avatar) === avatar ? 'powerapp-avatar-option is-selected' : 'powerapp-avatar-option'}
                  type="button"
                  key={avatar}
                  aria-label={`Choose avatar ${avatar}`}
                  aria-pressed={Number(form.avatar) === avatar}
                  onClick={() => onSelectAvatar(avatar)}
                >
                  <PixelAvatar variant={avatar} label="" size={42} />
                </button>
              ))}
            </div>
          </fieldset>
          <div className="powerapp-form-grid">
            <label>
              Name
              <input name="name" value={form.name} onChange={onChange} required />
            </label>
            <label>
              Job role
              <input name="role" value={form.role} onChange={onChange} placeholder="e.g. UX Strategist" required />
            </label>
            <label>
              Current level
              <select name="level" value={form.level} onChange={onChange} required>
                <option value="">Choose a level</option>
                {[1, 2, 3, 4, 5].map((level) => (
                  <option value={level} key={level}>Level {level} - {levelTitles[level]}</option>
                ))}
              </select>
            </label>
            <label>
              I am an
              <select name="personnelType" value={form.personnelType} onChange={onChange} required>
                <option value="">Choose one</option>
                <option value="Advisor">Advisor</option>
                <option value="Advisee">Advisee</option>
                <option value="Both">Both</option>
              </select>
            </label>
            <label className="powerapp-form-grid__wide">
              Things I like
              <textarea name="likes" value={form.likes} onChange={onChange} rows="2" required />
            </label>
            <label className="powerapp-form-grid__wide">
              Things I dislike
              <textarea name="dislikes" value={form.dislikes} onChange={onChange} rows="2" />
            </label>
            <label className="powerapp-form-grid__wide">
              Skills (separate each with a comma)
              <input name="skills" value={form.skills} onChange={onChange} placeholder="Design systems, research" required />
            </label>
          </div>
          <div className="powerapp-form-actions">
            {complete && <p role="status">Your profile is saved.</p>}
            <button className="powerapp-button" type="submit">Save profile</button>
          </div>
        </form>
      </section>
    </main>
  )
}

function OnboardingFlow({
  step,
  form,
  onChange,
  onSelectAvatar,
  useOffice365Picture,
  onToggleOffice365Picture,
  skillPoints,
  remainingSkillPoints,
  onSkillPointChange,
  onPrevious,
  onNext,
  onComplete,
}) {
  const progress = step * 25

  return (
    <main className="powerapp-onboarding">
      <div className="powerapp-onboarding-progress">
        <div
          className="powerapp-onboarding-progress__track"
          role="progressbar"
          aria-label="Profile setup progress"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={progress}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
        <p>{progress}% of profile setup completed</p>
      </div>

      {step === 0 && <h1 className="powerapp-onboarding-greeting">Hello user!</h1>}

      <section className={`powerapp-onboarding-panel powerapp-onboarding-panel--step-${step + 1}`}>
        {step === 0 && (
          <>
            <header className="powerapp-onboarding-intro">
              <h2>Welcome to your X&amp;D Dashboard!</h2>
              <p>Here you&apos;ll be able to track your journey as an advisor, an advisee, or both!</p>
              <p>
                Through your journey, you&apos;ll level up your persona by earning badges or completing your goals.
                Badges are earned by meeting certain milestones, while goals are created by you.
              </p>
              <p>
                Let&apos;s start shaping your persona! What makes you, you? Are you an advisee, an advisor, or both?
                Feel free to also fill out your likes and dislikes below.
              </p>
            </header>

            <fieldset className="powerapp-onboarding-roles">
              <legend className="powerapp-visually-hidden">Choose your role</legend>
              {['Advisee', 'Advisor', 'Both'].map((role) => (
                <label key={role}>
                  <input
                    type="radio"
                    name="personnelType"
                    value={role}
                    checked={form.personnelType === role}
                    onChange={onChange}
                  />
                  {role}
                </label>
              ))}
            </fieldset>

            <div className="powerapp-onboarding-about">
              <label>
                Likes (i.e., What are your favorite things or places in the world? What are your hobbies?)
                <textarea name="likes" value={form.likes} onChange={onChange} rows="2" />
              </label>
              <label>
                Dislikes (i.e., What are your pet peeves? What foods do you dislike?)
                <textarea name="dislikes" value={form.dislikes} onChange={onChange} rows="2" />
              </label>
            </div>
            <div className="powerapp-onboarding-actions">
              <button className="powerapp-button" type="button" onClick={onNext}>Next</button>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <p className="powerapp-onboarding-step-copy">
              As you level up, you will gain new titles. Titles cannot be changed, they are tied to your current
              level. You will also unlock new avatars that you can apply to be your profile picture.
            </p>
            <div className="powerapp-onboarding-avatar-layout">
              <div className="powerapp-onboarding-avatar-preview">
                <div className="powerapp-onboarding-level-card">
                  <span>Current Level &amp; Title:</span>
                  <strong>1-{levelTitles[1]}</strong>
                </div>
                <PixelAvatar variant={Number(form.avatar)} label={`${form.name}'s selected avatar`} size={136} />
              </div>
              <div className="powerapp-onboarding-avatar-selector">
                <p>Select an avatar from the options below or select &apos;Use Office 365 picture&apos;:</p>
                <label className="powerapp-office365-option">
                  <input
                    type="checkbox"
                    checked={useOffice365Picture}
                    onChange={onToggleOffice365Picture}
                  />
                  Use Office 365 picture
                </label>
                {useOffice365Picture && (
                  <p className="powerapp-onboarding-note" role="status">
                    Office 365 photos aren&apos;t connected in this demo; your selected drawn avatar stays in use.
                  </p>
                )}
                <div className="powerapp-onboarding-avatar-options">
                  {onboardingAvatars.map(({ variant, name }) => (
                    <button
                      className={Number(form.avatar) === variant ? 'is-selected' : ''}
                      type="button"
                      key={variant}
                      aria-pressed={Number(form.avatar) === variant}
                      onClick={() => onSelectAvatar(variant)}
                    >
                      <PixelAvatar variant={variant} label="" size={64} />
                      <span>{name}</span>
                    </button>
                  ))}
                  <LockedAvatarOption className="powerapp-onboarding-locked-avatar" />
                </div>
              </div>
            </div>
            <div className="powerapp-onboarding-actions powerapp-onboarding-actions--with-previous">
              <button
                className="powerapp-button powerapp-button--secondary"
                type="button"
                onClick={onPrevious}
              >
                Previous
              </button>
              <button className="powerapp-button" type="button" onClick={onNext}>Next</button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <p className="powerapp-onboarding-step-copy">
              You will also gain skill points as you level up. The higher the level, the more skill points you earn.
            </p>
            <section className="powerapp-onboarding-skills">
              <p>
                Go ahead and allocate your 3 skill points into your different skills. Use the plus buttons to
                increment for each skill and the minus button to decrement for each skill.
              </p>
              <h2>Skills</h2>
              <p className="powerapp-onboarding-points">
                <strong>{remainingSkillPoints}</strong> skill points left to allocate.
              </p>
              <ul className="powerapp-skill-point-list">
                {skillPoints.map((skill) => (
                  <li key={skill.name}>
                    <span className="powerapp-skill-name">
                      <SkillIcon name={skill.name} />
                      {skill.name}:
                    </span>
                    <span className="powerapp-skill-value">{skill.points}</span>
                    <span className="powerapp-skill-controls">
                      <button
                        type="button"
                        onClick={() => {
                          if (skill.points > 0) onSkillPointChange(skill.name, -1)
                        }}
                        aria-disabled={skill.points === 0}
                        aria-label={`Remove one ${skill.name} skill point`}
                      >
                        −
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (remainingSkillPoints > 0) onSkillPointChange(skill.name, 1)
                        }}
                        aria-disabled={remainingSkillPoints === 0}
                        aria-label={`Add one ${skill.name} skill point`}
                      >
                        +
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
            <div className="powerapp-onboarding-actions powerapp-onboarding-actions--with-previous">
              <button
                className="powerapp-button powerapp-button--secondary"
                type="button"
                onClick={onPrevious}
              >
                Previous
              </button>
              <button className="powerapp-button" type="button" onClick={onComplete}>
                Complete profile setup
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  )
}

function AssignmentCard({ assignment, onRemove }) {
  return (
    <article className="powerapp-assignment-card">
      <div className="powerapp-assignment-card__top">
        <PixelAvatar variant={assignment.avatar} label={`${assignment.name}'s pixel avatar`} size={68} />
        <div className="powerapp-assignment-card__identity">
          <h2>{assignment.name}</h2>
          <p>{assignment.role}, {assignment.roleLevel}</p>
          <p>Level: {assignment.level} - {assignment.title}</p>
          <p>Personnel type: {assignment.relationship}</p>
        </div>
        <div className="powerapp-assignment-card__badges">
          <h3>Badges</h3>
          <div className="powerapp-badge-row">
            {assignment.badges.map((badge, index) => (
              <span
                className="powerapp-badge"
                key={badge}
                role="img"
                aria-label={badge}
                title={badge}
              >
                {badgeSymbols[index % badgeSymbols.length]}
              </span>
            ))}
          </div>
        </div>
        <button
          className="powerapp-remove-button"
          type="button"
          onClick={() => onRemove(assignment.id)}
          aria-label={`Remove ${assignment.name} from assignments`}
        >
          <svg
            className="powerapp-trash-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" />
          </svg>
        </button>
      </div>
      <div className="powerapp-assignment-card__interests">
        <p><strong>Likes:</strong> {assignment.likes}</p>
        <p><strong>Dislikes:</strong> {assignment.dislikes}</p>
      </div>
      <div className="powerapp-skills">
        <h3>Skills</h3>
        <ul>
          {assignment.skills.map(([skill, score]) => (
            <li key={skill}>{skill}: {score}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}

function NewAssignmentForm({
  form,
  people,
  relationshipOptions,
  pickerKey,
  nameError,
  onPersonChange,
  onRelationshipChange,
  onSubmit,
  onCancel,
}) {
  return (
    <form className="powerapp-panel powerapp-assignment-form" onSubmit={onSubmit}>
      <div className="powerapp-landing-panel-heading">
        <h2 id="powerapp-add-assignment-title">Add a new assignment</h2>
        <button
          className="powerapp-dialog-close"
          type="button"
          onClick={onCancel}
          aria-label="Close add assignment dialog"
        >
          ×
        </button>
      </div>
      {relationshipOptions.length > 1 && (
        <fieldset className="powerapp-relationship-options">
          <legend>Are you adding an advisor or an advisee?</legend>
          {relationshipOptions.map((relationship) => (
            <label key={relationship}>
              <input
                type="radio"
                name="relationship"
                value={relationship}
                checked={form.relationship === relationship}
                onChange={onRelationshipChange}
              />
              {relationship}
            </label>
          ))}
        </fieldset>
      )}
      <div className="powerapp-assignment-search">
        <Label htmlFor="powerapp-assignment-person">Search people</Label>
        <ComboBox
          key={pickerKey}
          id="powerapp-assignment-person"
          name="name"
          options={people.map((person) => ({
            value: person.name,
            label: `${person.name} — ${person.role}`,
          }))}
          defaultValue={form.name}
          assistiveHint={`Search the sample ${form.relationship.toLowerCase()} directory.`}
          noResults={`No sample ${form.relationship.toLowerCase()} profiles found.`}
          onChange={(personName) => onPersonChange(personName || '')}
          inputProps={{
            required: true,
            'aria-invalid': nameError ? 'true' : undefined,
          }}
        />
        <p className="powerapp-field-help" id="powerapp-assignment-people-help">
          Search sample {form.relationship.toLowerCase()} profiles.
        </p>
        {nameError && <p className="powerapp-field-error" role="alert">{nameError}</p>}
      </div>
      <div className="powerapp-form-actions">
        <button className="powerapp-button" type="submit">Add assignment</button>
        <button className="powerapp-button powerapp-button--secondary" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

function Assignments({
  assignments,
  userRelationship,
  activeRelationship,
  onSelectRelationship,
  onRemove,
  onBack,
  onAddAssignment,
}) {
  const relationshipOptions = getAssignableRelationships(userRelationship)
  const defaultRelationship = relationshipOptions[0] || 'Advisor'
  const displayedRelationship = userRelationship === 'Both' ? activeRelationship : defaultRelationship
  const [isAdding, setIsAdding] = useState(false)
  const [form, setForm] = useState({ name: '', relationship: defaultRelationship })
  const [pickerKey, setPickerKey] = useState(0)
  const [nameError, setNameError] = useState('')
  const [assignmentPage, setAssignmentPage] = useState(0)
  const dialogRef = useRef(null)
  const availablePeople = mockAssignmentPeople.filter(
    (person) => relationshipOptions.includes(form.relationship)
      && person.relationship === form.relationship
      && !assignments.some((assignment) => assignment.name === person.name),
  )
  const visibleAssignments = assignments.filter((item) => item.relationship === displayedRelationship)
  const currentPage = Math.min(assignmentPage, Math.max(visibleAssignments.length - 1, 0))
  const currentAssignment = visibleAssignments[currentPage]
  const counts = {
    Advisor: assignments.filter((item) => item.relationship === 'Advisor').length,
    Advisee: assignments.filter((item) => item.relationship === 'Advisee').length,
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isAdding && !dialog.open) dialog.showModal()
    if (!isAdding && dialog.open) dialog.close()
  }, [isAdding])

  function handlePersonChange(personName) {
    setNameError('')
    setForm((current) => ({ ...current, name: personName }))
  }

  function handleRelationshipChange(event) {
    setNameError('')
    setForm((current) => ({ ...current, relationship: event.target.value, name: '' }))
    setPickerKey((current) => current + 1)
  }

  function handleSubmit(event) {
    event.preventDefault()
    const person = availablePeople.find((item) => item.name === form.name.trim())
    if (!person) {
      setNameError('Select a person from the sample directory.')
      return
    }

    setAssignmentPage(assignments.filter((item) => item.relationship === form.relationship).length)
    onSubmitAssignment(person)
    setForm({ name: '', relationship: defaultRelationship })
    setPickerKey((current) => current + 1)
    setNameError('')
    setIsAdding(false)
  }

  function openAddAssignmentDialog() {
    setForm({ name: '', relationship: defaultRelationship })
    setPickerKey((current) => current + 1)
    setNameError('')
    setIsAdding(true)
  }

  function onSubmitAssignment(person) {
    onAddAssignment({ ...person, id: Date.now() })
  }

  return (
    <main className="powerapp-content powerapp-assignments-page">
      <div className="powerapp-page-heading">
        <button className="powerapp-back-button" type="button" onClick={onBack}>
          Back to dashboard
        </button>
        <button
          className="powerapp-button"
          type="button"
          aria-haspopup="dialog"
          aria-controls="powerapp-add-assignment-dialog"
          onClick={openAddAssignmentDialog}
        >
          Add new assignments
        </button>
      </div>
      <section className="powerapp-panel powerapp-assignments-panel">
        <h1>Assignments</h1>
        {userRelationship === 'Both' && (
          <div className="powerapp-assignment-tabs" role="group" aria-label="Filter assignments">
            {['Advisee', 'Advisor'].map((relationship) => (
              <button
                type="button"
                key={relationship}
                aria-pressed={displayedRelationship === relationship}
                onClick={() => {
                  setAssignmentPage(0)
                  onSelectRelationship(relationship)
                }}
              >
                {relationship}s ({counts[relationship]})
              </button>
            ))}
          </div>
        )}

        <dialog
          className="powerapp-assignment-dialog"
          id="powerapp-add-assignment-dialog"
          ref={dialogRef}
          aria-labelledby="powerapp-add-assignment-title"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault()
              setIsAdding(false)
            }
          }}
          onCancel={() => setIsAdding(false)}
          onClose={() => setIsAdding(false)}
        >
          <NewAssignmentForm
            form={form}
            people={availablePeople}
            relationshipOptions={relationshipOptions}
            pickerKey={`${form.relationship}-${pickerKey}`}
            nameError={nameError}
            onPersonChange={handlePersonChange}
            onRelationshipChange={handleRelationshipChange}
            onSubmit={handleSubmit}
            onCancel={() => setIsAdding(false)}
          />
        </dialog>

        <div className="powerapp-assignment-list" aria-live="polite">
          {currentAssignment ? (
            <AssignmentCard assignment={currentAssignment} onRemove={onRemove} key={currentAssignment.id} />
          ) : (
            <p className="powerapp-empty-state">No {displayedRelationship.toLowerCase()} assignments yet.</p>
          )}
        </div>
        {visibleAssignments.length > 1 && (
          <nav className="powerapp-assignment-pagination" aria-label={`${displayedRelationship} assignment pages`}>
            {currentPage > 0 ? (
              <button
                className="powerapp-assignment-page-button"
                type="button"
                onClick={() => setAssignmentPage(currentPage - 1)}
              >
                Previous
              </button>
            ) : <span />}
            {currentPage < visibleAssignments.length - 1 ? (
              <button
                className="powerapp-assignment-page-button"
                type="button"
                onClick={() => setAssignmentPage(currentPage + 1)}
              >
                Next
              </button>
            ) : <span />}
          </nav>
        )}
        <p className="powerapp-assignment-count">
          {visibleAssignments.length ? `${currentPage + 1} of ${visibleAssignments.length}` : '0 of 0'}
        </p>
      </section>
    </main>
  )
}

function PowerAppDemo() {
  const [view, setView] = useState('onboarding')
  const [onboardingStep, setOnboardingStep] = useState(0)
  const [onboardingForm, setOnboardingForm] = useState({
    name: 'Emily Diaz',
    personnelType: 'Advisee',
    likes: '',
    dislikes: '',
    avatar: 1,
  })
  const [useOffice365Picture, setUseOffice365Picture] = useState(false)
  const [activeRelationship, setActiveRelationship] = useState('Advisor')
  const [assignments, setAssignments] = useState([])
  const [profile, setProfile] = useState({
    name: 'Emily Diaz',
    role: 'UX Strategist',
    level: 1,
    title: levelTitles[1],
    avatar: 1,
    personnelType: 'Advisor',
    likes: 'dogs',
    dislikes: 'cats',
    skills: ['Design Systems', 'Teamwork', 'Leadership', 'UI Design', 'UX Research'],
    complete: false,
  })
  const [profileForm, setProfileForm] = useState(initialProfileForm)
  const [aboutDraft, setAboutDraft] = useState({
    likes: 'dogs',
    dislikes: 'cats',
  })
  const [aboutSaved, setAboutSaved] = useState(false)
  const [goals, setGoals] = useState([])
  const [newGoal, setNewGoal] = useState('')
  const [goalError, setGoalError] = useState('')
  const [xpEarned, setXpEarned] = useState(0)
  const [skillPoints, setSkillPoints] = useState(initialSkillPoints)
  const [savedSkillPoints, setSavedSkillPoints] = useState(initialSkillPoints)
  const [skillsSaved, setSkillsSaved] = useState(false)
  const saveStatusTimeoutsRef = useRef({ about: null, skills: null })
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [feedbackText, setFeedbackText] = useState('')
  const [feedbackSent, setFeedbackSent] = useState(false)
  const feedbackDialogRef = useRef(null)
  const [unsavedChangesOpen, setUnsavedChangesOpen] = useState(false)
  const [pendingView, setPendingView] = useState(null)
  const unsavedChangesDialogRef = useRef(null)

  useEffect(() => () => {
    const timeouts = saveStatusTimeoutsRef.current
    if (timeouts.about !== null) clearTimeout(timeouts.about)
    if (timeouts.skills !== null) clearTimeout(timeouts.skills)
  }, [])

  useEffect(() => {
    const dialog = feedbackDialogRef.current
    if (!dialog) return

    if (feedbackOpen && !dialog.open) dialog.showModal()
    if (!feedbackOpen && dialog.open) dialog.close()
  }, [feedbackOpen])

  useEffect(() => {
    const dialog = unsavedChangesDialogRef.current
    if (!dialog) return

    if (unsavedChangesOpen && !dialog.open) dialog.showModal()
    if (!unsavedChangesOpen && dialog.open) dialog.close()
  }, [unsavedChangesOpen])

  function clearSaveStatus(section) {
    const timeout = saveStatusTimeoutsRef.current[section]
    if (timeout !== null) clearTimeout(timeout)
    saveStatusTimeoutsRef.current[section] = null

    if (section === 'about') setAboutSaved(false)
    if (section === 'skills') setSkillsSaved(false)
  }

  function showSaveStatus(section) {
    clearSaveStatus(section)
    if (section === 'about') setAboutSaved(true)
    if (section === 'skills') setSkillsSaved(true)
    saveStatusTimeoutsRef.current[section] = setTimeout(() => clearSaveStatus(section), 6500)
  }

  function clearSaveStatuses() {
    clearSaveStatus('about')
    clearSaveStatus('skills')
  }

  function commitViewChange(nextView) {
    setFeedbackOpen(false)
    clearSaveStatuses()
    if (nextView === 'assignments') {
      setActiveRelationship(getAssignableRelationships(profile.personnelType)[0] || 'Advisor')
    }
    setView(nextView)
  }

  function changeView(nextView) {
    if (nextView === view) return true

    const hasUnsavedAbout = aboutDraft.likes !== profile.likes
      || aboutDraft.dislikes !== profile.dislikes
    const hasUnaddedGoal = newGoal.length > 0
    const hasUnsavedSkills = skillPoints.length !== savedSkillPoints.length
      || skillPoints.some((skill, index) => (
        skill.name !== savedSkillPoints[index]?.name
        || skill.points !== savedSkillPoints[index]?.points
      ))

    if (view === 'dashboard' && (hasUnsavedAbout || hasUnaddedGoal || hasUnsavedSkills)) {
      setPendingView(nextView)
      setUnsavedChangesOpen(true)
      return false
    }

    commitViewChange(nextView)
    return true
  }

  function stayOnCurrentPage() {
    setUnsavedChangesOpen(false)
    setPendingView(null)
  }

  function leaveWithoutSaving() {
    if (!pendingView) {
      stayOnCurrentPage()
      return
    }

    const nextView = pendingView
    setAboutDraft({ likes: profile.likes, dislikes: profile.dislikes })
    setNewGoal('')
    setGoalError('')
    setSkillPoints(savedSkillPoints.map(({ name, points }) => ({ name, points })))
    setPendingView(null)
    setUnsavedChangesOpen(false)
    commitViewChange(nextView)
  }

  function handleProfileChange(event) {
    setProfileForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function handleOnboardingChange(event) {
    setOnboardingForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function completeOnboarding() {
    const likes = onboardingForm.likes.trim()
    const dislikes = onboardingForm.dislikes.trim()
    setProfile((current) => ({
      ...current,
      name: onboardingForm.name,
      level: 1,
      title: levelTitles[1],
      personnelType: onboardingForm.personnelType,
      likes,
      dislikes,
      avatar: Number(onboardingForm.avatar),
      skills: skillPoints.filter((skill) => skill.points > 0).map((skill) => skill.name),
      complete: true,
    }))
    setSavedSkillPoints(skillPoints.map(({ name, points }) => ({ name, points })))
    setAboutDraft({ likes, dislikes })
    setAboutSaved(false)
    changeView('dashboard')
  }

  function handleProfileSubmit(event) {
    event.preventDefault()
    setProfile((current) => ({
      ...current,
      name: profileForm.name.trim(),
      role: profileForm.role.trim(),
      level: Number(profileForm.level),
      title: levelTitles[profileForm.level],
      personnelType: profileForm.personnelType,
      likes: profileForm.likes.trim(),
      dislikes: profileForm.dislikes.trim(),
      skills: profileForm.skills.split(',').map((skill) => skill.trim()).filter(Boolean),
      avatar: Number(profileForm.avatar),
      complete: true,
    }))
    setAboutDraft({
      likes: profileForm.likes.trim(),
      dislikes: profileForm.dislikes.trim(),
    })
    setAboutSaved(false)
    changeView('dashboard')
  }

  function handleAboutChange(field, value) {
    setAboutDraft((current) => ({ ...current, [field]: value }))
    clearSaveStatus('about')
  }

  function handleSaveAbout() {
    setProfile((current) => ({
      ...current,
      likes: aboutDraft.likes.trim(),
      dislikes: aboutDraft.dislikes.trim(),
    }))
    setAboutDraft((current) => ({
      likes: current.likes.trim(),
      dislikes: current.dislikes.trim(),
    }))
    showSaveStatus('about')
  }

  function handleSaveSkills() {
    setSavedSkillPoints(skillPoints.map(({ name, points }) => ({ name, points })))
    showSaveStatus('skills')
  }

  function handleAddGoal(event) {
    event.preventDefault()
    const text = newGoal.trim()
    if (!text) return
    if (goals.length >= 10) {
      setGoalError("You've reached the 10-goal limit. Remove a goal before adding another.")
      return
    }

    setGoals((current) => [...current, {
      id: Date.now(),
      text,
      completed: false,
      rewarded: false,
    }])
    setNewGoal('')
    setGoalError('')
  }

  function handleGoalChange(value) {
    setNewGoal(value)
    if (goalError) setGoalError('')
  }

  function handleRemoveGoal(goalId) {
    setGoals((current) => current.filter((goal) => goal.id !== goalId))
    setGoalError('')
  }

  function handleToggleGoal(goalId) {
    const goal = goals.find((item) => item.id === goalId)
    if (!goal) return

    const completed = !goal.completed
    if (completed && !goal.rewarded) setXpEarned((current) => current + 15)
    setGoals((current) => current.map((item) => (
      item.id === goalId
        ? { ...item, completed, rewarded: item.rewarded || completed }
        : item
    )))
  }

  function handleSkillPointChange(skillName, delta, maxTotal = 3) {
    setSkillPoints((current) => {
      const total = current.reduce((sum, skill) => sum + skill.points, 0)

      return current.map((skill) => {
        if (skill.name !== skillName) return skill
        if (delta > 0 && (total >= maxTotal || skill.points >= 5)) return skill
        return { ...skill, points: Math.max(0, skill.points + delta) }
      })
    })
    clearSaveStatus('skills')
  }

  function handleLevelUp() {
    const currentLevel = Math.min(maxLevel, Math.max(1, Number(profile.level) || 1))
    const xpRequirement = getXpRequirementForNextLevel(currentLevel)
    if (currentLevel >= maxLevel || xpEarned < xpRequirement) return null

    const nextLevel = currentLevel + 1
    const details = {
      fromLevel: currentLevel,
      fromTitle: levelTitles[currentLevel],
      toLevel: nextLevel,
      toTitle: levelTitles[nextLevel],
      skillPointsGained: skillPointBudgets[nextLevel] - skillPointBudgets[currentLevel],
      unlockedAvatars: getAvatarsUnlockedAtLevel(nextLevel),
    }

    setProfile((current) => ({
      ...current,
      level: nextLevel,
      title: levelTitles[nextLevel],
    }))
    setXpEarned((current) => Math.max(0, current - xpRequirement))
    return details
  }

  function handleFeedbackSubmit(event) {
    event.preventDefault()
    setFeedbackSent(true)
  }

  function addAssignment(assignment) {
    setAssignments((current) => [...current, assignment])
    setActiveRelationship(assignment.relationship)
  }

  function removeAssignment(assignmentId) {
    setAssignments((current) => current.filter((assignment) => assignment.id !== assignmentId))
  }

  return (
    <div className="powerapp-demo">
      <div className="powerapp-shell">
        {view !== 'onboarding' && (
          <AppHeader
            profile={profile}
            showFeedback={view === 'dashboard'}
            onLeaveFeedback={() => {
              setFeedbackOpen((current) => !current)
              setFeedbackSent(false)
            }}
          />
        )}
        {view === 'onboarding' && (
          <OnboardingFlow
            step={onboardingStep}
            form={onboardingForm}
            onChange={handleOnboardingChange}
            onSelectAvatar={(avatar) => setOnboardingForm((current) => ({ ...current, avatar }))}
            useOffice365Picture={useOffice365Picture}
            onToggleOffice365Picture={() => setUseOffice365Picture((current) => !current)}
            skillPoints={skillPoints}
            remainingSkillPoints={Math.max(0, skillPointBudgets[1] - skillPoints.reduce((total, skill) => total + skill.points, 0))}
            onSkillPointChange={handleSkillPointChange}
            onPrevious={() => setOnboardingStep((current) => Math.max(0, current - 1))}
            onNext={() => setOnboardingStep((current) => Math.min(2, current + 1))}
            onComplete={completeOnboarding}
          />
        )}
        <dialog
          className="powerapp-feedback-dialog"
          ref={feedbackDialogRef}
          aria-labelledby="feedback-title"
          onCancel={() => setFeedbackOpen(false)}
          onClose={() => setFeedbackOpen(false)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setFeedbackOpen(false)
          }}
        >
          <section className="powerapp-panel powerapp-feedback-dialog__panel">
            <div className="powerapp-landing-panel-heading">
              <h2 id="feedback-title">Leave feedback</h2>
              <button
                className="powerapp-dialog-close"
                type="button"
                onClick={() => setFeedbackOpen(false)}
                aria-label="Close feedback"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleFeedbackSubmit}>
              <label htmlFor="powerapp-feedback-text">What would you like to share?</label>
              <textarea
                id="powerapp-feedback-text"
                value={feedbackText}
                onChange={(event) => setFeedbackText(event.target.value)}
                required
              />
              <button className="powerapp-compact-button" type="submit">Send feedback</button>
            </form>
            {feedbackSent && (
              <p className="powerapp-save-status" role="status">
                Thanks for sharing. This prototype does not send feedback to a service.
              </p>
            )}
          </section>
        </dialog>
        <dialog
          className="powerapp-feedback-dialog"
          ref={unsavedChangesDialogRef}
          aria-labelledby="unsaved-changes-title"
          aria-describedby="unsaved-changes-description"
          onCancel={stayOnCurrentPage}
          onClose={stayOnCurrentPage}
        >
          <section className="powerapp-panel powerapp-feedback-dialog__panel">
            <div className="powerapp-landing-panel-heading">
              <h2 id="unsaved-changes-title">Unsaved changes</h2>
              <button
                className="powerapp-dialog-close"
                type="button"
                onClick={stayOnCurrentPage}
                aria-label="Close unsaved changes dialog"
              >
                ×
              </button>
            </div>
            <p id="unsaved-changes-description">
              Your About Me edits, skill point changes, or unadded goal text will be lost if you leave this page.
            </p>
            <div className="powerapp-form-actions">
              <button className="powerapp-button" type="button" onClick={leaveWithoutSaving}>
                Leave without saving
              </button>
              <button
                className="powerapp-button powerapp-button--secondary"
                type="button"
                onClick={stayOnCurrentPage}
              >
                Stay on this page
              </button>
            </div>
          </section>
        </dialog>
        {view === 'dashboard' && (
          <Dashboard
            profile={profile}
            aboutDraft={aboutDraft}
            aboutSaved={aboutSaved}
            goals={goals}
            newGoal={newGoal}
            goalError={goalError}
            xpEarned={xpEarned}
            skillPoints={skillPoints}
            skillsSaved={skillsSaved}
            onAboutChange={handleAboutChange}
            onSaveAbout={handleSaveAbout}
            onGoalChange={handleGoalChange}
            onAddGoal={handleAddGoal}
            onToggleGoal={handleToggleGoal}
            onRemoveGoal={handleRemoveGoal}
            onSaveSkills={handleSaveSkills}
            onLevelUp={handleLevelUp}
            onOpenBadgeGallery={() => changeView('badges')}
            onSelectAvatar={(avatar) => setProfile((current) => ({ ...current, avatar }))}
            onSkillPointChange={(skillName, delta) => handleSkillPointChange(
              skillName,
              delta,
              getSkillPointBudget(profile.level),
            )}
            assignments={assignments}
            onOpenAssignments={() => changeView('assignments')}
          />
        )}
        {view === 'badges' && (
          <BadgeGallery
            personnelType={profile.personnelType}
            onBack={() => changeView('dashboard')}
          />
        )}
        {view === 'profile' && (
          <ProfileSetup
            form={profileForm}
            onChange={handleProfileChange}
            onSelectAvatar={(avatar) => setProfileForm((current) => ({ ...current, avatar }))}
            onSubmit={handleProfileSubmit}
            onBack={() => changeView('dashboard')}
            complete={profile.complete}
          />
        )}
        {view === 'assignments' && (
          <Assignments
            assignments={assignments}
            userRelationship={profile.personnelType}
            activeRelationship={activeRelationship}
            onSelectRelationship={setActiveRelationship}
            onRemove={removeAssignment}
            onBack={() => changeView('dashboard')}
            onAddAssignment={addAssignment}
          />
        )}
      </div>
    </div>
  )
}

export default PowerAppDemo
