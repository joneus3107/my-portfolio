import React, { useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Typography } from '@mui/material';
import { ChevronDown } from 'lucide-react';
import { ProjectIssue } from '../../types';

interface IssueDetailProps {
  issues: ProjectIssue[];
}

export const IssueDetail: React.FC<IssueDetailProps> = ({ issues }) => {
  // Vị trí của mục đang mở, null là đóng hết. Mặc định mở mục đầu tiên
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      {issues.map((item, idx) => (
        <Accordion
          key={idx}
          expanded={openIndex === idx}
          onChange={(_, isOpen) => setOpenIndex(isOpen ? idx : null)}
          disableGutters
          square
          elevation={0}
          sx={{
            backgroundColor: 'transparent',
            borderBottom: '1px solid #DDD8CE',
            '&::before': { display: 'none' },
          }}
        >
          <AccordionSummary
            expandIcon={<ChevronDown className="w-4 h-4" />}
            sx={{ px: 0, '&:hover': { color: '#1F6B4A' } }}
          >
            <Typography component="span" sx={{ fontSize: 16, fontWeight: 600 }}>
              {item.issue}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0, pt: 0, pb: 2 }}>
            <Typography sx={{ fontSize: 14, lineHeight: 1.8, color: '#5C5C5C' }}>
              {item.desc}
            </Typography>
            <Typography sx={{ fontSize: 14, lineHeight: 1.8, fontWeight: 500, color: '#1F6B4A', mt: 1.75 }}>
              {item.answer}
            </Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
};
