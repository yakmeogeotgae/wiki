// 정책 도메인. 접두어를 더하면 여기에 한 줄을 더한다
export const domains = [
  { prefix: 'MEM', doc: 'member', name: '회원', about: '가입, 로그인, 닉네임, 프로필' },
  { prefix: 'FAM', doc: 'family', name: '가족', about: '구성원, 가족장, 초대 코드' },
  { prefix: 'PET', doc: 'pet', name: '반려동물', about: '반려동물' },
  { prefix: 'RX', doc: 'prescription', name: '약과 처방', about: '약 목록, 처방' },
  { prefix: 'DOSE', doc: 'dose', name: '복용', about: '상태, 기록, 놓침, 취소, 달력' },
  { prefix: 'NOTI', doc: 'notification', name: '알림', about: '알림의 종류와 받는 사람' },
]
