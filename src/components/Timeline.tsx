import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap, faMicrochip, faUsers } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career & Education History</h1>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="Sep 2025 - Present"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Prakticum Assistant</h3>
            <h4 className="vertical-timeline-element-subtitle">Informatics Laboratory Telkom University</h4>
            <p>
              Guided dozens of undergraduate students in computer practical sessions, explaining programming concepts, debugging code, and conducting network analysis.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Oct 2025 - Present"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faMicrochip} />}
          >
            <h3 className="vertical-timeline-element-title">Member of Study Group</h3>
            <h4 className="vertical-timeline-element-subtitle">IoT Labs Telkom University</h4>
            <p>
              Exploring IoT system architecture, hardware-software integration, and hands-on sensor/actuator programming under laboratory assistant guidance.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Sep 2025 - Nov 2025"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faUsers} />}
          >
            <h3 className="vertical-timeline-element-title">Member of Logistic Division</h3>
            <h4 className="vertical-timeline-element-subtitle">HMIT Cadre Leadership Training</h4>
            <p>
              Managed physical logistics, resource mobilization, and stood by for emergency demands to ensure efficient event execution.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Aug 2025 - Sep 2025"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faUsers} />}
          >
            <h3 className="vertical-timeline-element-title">Head Division of Decoration</h3>
            <h4 className="vertical-timeline-element-subtitle">Pijar Nusantara Event</h4>
            <p>
              Led division brainstorming, designed event decorations, and managed site layout logistics to host a successful community gathering.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Feb 2025 - Dec 2025"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faUsers} />}
          >
            <h3 className="vertical-timeline-element-title">Member of External Division</h3>
            <h4 className="vertical-timeline-element-subtitle">UKM Kalimantan</h4>
            <p>
              Fostered relations with external student groups, handled public interactions, and initiated collaborative events outside the organization.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="Sep 2023 - Present"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">Bachelor of Information Technology</h3>
            <h4 className="vertical-timeline-element-subtitle">Telkom University</h4>
            <p>
              Focusing on software engineering, system analysis, network engineering, and AI integration. Active in laboratory teaching assistance and tech study groups.
            </p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="May 2020 - Jul 2023"
            iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">Computer Systems Networking Engineer</h3>
            <h4 className="vertical-timeline-element-subtitle">SMK Negeri 1 Pandeglang</h4>
            <p>
              Acquired foundational skills in network administration, hardware maintenance, routing protocols, and systems configuration.
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;