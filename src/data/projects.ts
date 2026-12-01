import type { ProjectEntry } from '@/types';

export const projects: ProjectEntry[] = [
  {
    company: 'SecureCo, Inc.',
    title: 'iOS Client Demo',
    description:
      "SecureCo CONNECT for iOS: a native VPN client I architected and built in Swift and SwiftUI. It started as a prototype to demonstrate the network and grew into the full production app, bridged to the company's C++ networking stack through a native wrapper I wrote.",
    thumbnail: '/assets/images/thumbnails/ios.jpg',
    videoUrl: 'https://www.youtube.com/embed/r4OrayDG5k0',
  },
  {
    company: 'SecureCo, Inc.',
    title: 'Android Client Demo',
    description:
      'The Android counterpart to SecureCo CONNECT, written in Java. I took it from a quick proof of concept to a consumer-facing product, with its own native bridge to the shared C++ stack and an automated build pipeline.',
    thumbnail: '/assets/images/thumbnails/android.jpg',
    videoUrl: 'https://www.youtube.com/embed/BaY8iDENMx4',
  },
  {
    company: 'SecureCo, Inc.',
    title: 'MacOS Client Demo',
    description:
      'SecureCo CONNECT for the desktop. I reused much of the SwiftUI interface from the iOS app, then built the part that had no mobile equivalent: a macOS system extension that carries the VPN tunnel.',
    thumbnail: '/assets/images/thumbnails/macos.jpg',
    videoUrl: 'https://www.youtube.com/embed/ROUbkq4S7ZA',
  },
  {
    company: 'SecureCo, Inc.',
    title: 'Mesh Simulator Demo',
    description:
      "An interactive visualizer and simulator that shows how SecureCo's mesh network behaves, built to demonstrate the product to customers. Written in React with MobX and MaterialUI, with the network graph itself rendered in D3.js.",
    thumbnail: '/assets/images/thumbnails/simulator.jpg',
    videoUrl: 'https://www.youtube.com/embed/bddTjAx_l44',
  },
  {
    company: 'SecureCo, Inc.',
    title: 'Customer Portal Demo',
    description:
      'The control center for SecureCo customers, built in React. Administrators manage their whole organization from one place: licenses, endpoints, users, groups, policies and nested sub-organizations.',
    thumbnail: '/assets/images/thumbnails/admin-portal.jpg',
    videoUrl: 'https://www.youtube.com/embed/E991YEpPX2o',
  },
  {
    company: 'PeerStream, Inc.',
    title: 'Firetalk Mobile App',
    description:
      'An always-on live streaming app for a new generation of broadcasters. I led iOS development on a three-person team, building the app in Swift from initial setup to App Store release, including multi-user video broadcasting, live text chat and in-app payments.',
    thumbnail: '/assets/images/thumbnails/firetalk.jpg',
    images: [
      '/assets/images/firetalk/img-firetalk-1.png',
      '/assets/images/firetalk/img-firetalk-2.png',
      '/assets/images/firetalk/img-firetalk-3.png',
      '/assets/images/firetalk/img-firetalk-4.png',
    ],
  },
];
