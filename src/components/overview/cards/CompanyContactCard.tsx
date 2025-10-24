import companies from '../../../data/companies.json';
import type { Company } from '../../../types';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import CancelIcon from '@mui/icons-material/Cancel';
import BusinessIcon from '@mui/icons-material/Business';
import PersonIcon from '@mui/icons-material/Person';

export function CompanyContactCard({
  companyId,
  contactId,
  onCompanyChange,
  onContactChange
}: {
  companyId: string;
  contactId: string;
  onCompanyChange: (companyId: string, companyName: string) => void;
  onContactChange: (contactId: string, contactName: string) => void;
}) {
  // Get list of companies
  const companyList = (companies as Company[]) || [];

  // Get selected company and its contacts
  const selectedCompany = companyList.find(c => c.id === companyId);
  const contactList = selectedCompany?.contacts || [];
  
  return (
    <Card sx={{ border: 1, borderColor: 'divider', boxShadow: 'none', width: '100%' }}>
      <CardHeader
        title="Company & Contact"
        sx={{ borderBottom: 1, borderColor: 'divider', p: 2, '& .MuiCardHeader-title': { fontSize: '1rem' } }}
      />
      <CardContent sx={{ p: 2 }}>
        <Stack spacing={2}>
          <Box>
            {companyId && selectedCompany ? (
              <Chip
                icon={<BusinessIcon />}
                label={
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <span style={{ fontWeight: 600 }}>{selectedCompany.name}</span>
                  </Box>
                }
                onDelete={() => {
                  onCompanyChange('', '');
                  onContactChange('', '');
                }}
                deleteIcon={<CancelIcon />}
                sx={{ mb: 1, maxWidth: 400, minHeight: 48, alignItems: 'center', fontSize: 15, pl: 1 }}
              />
            ) : (
              <FormControl fullWidth>
                <InputLabel id="company-select-label">Company</InputLabel>
                <Select
                  labelId="company-select-label"
                  id="company-select"
                  value={companyId}
                  label="Company"
                  onChange={(e) => {
                    const company = companyList.find(c => c.id === e.target.value);
                    if (company) {
                      onCompanyChange(company.id, company.name);
                      onContactChange('', '');
                    }
                  }}
                  sx={{ maxWidth: 400 }}
                >
                  <MenuItem value=""><em>Select company...</em></MenuItem>
                  {companyList.map(company => (
                    <MenuItem key={company.id} value={company.id}>
                      {company.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </Box>

          <Box>
            {contactId && selectedCompany ? (
              (() => {
                const contact = contactList.find(c => c.id === contactId);
                if (!contact) return null;
                return (
                  <Chip
                    icon={<PersonIcon />}
                    label={
                      <Box sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        minWidth: 0,
                        maxWidth: 320,
                        overflow: 'hidden',
                      }}>
                        <Box sx={{
                          fontWeight: 600,
                          fontSize: 15,
                          color: 'text.primary',
                          whiteSpace: 'nowrap',
                          textOverflow: 'ellipsis',
                          overflow: 'hidden',
                          maxWidth: 280,
                        }}>{contact.name}</Box>
                        <Box sx={{
                          fontSize: 13,
                          color: 'text.secondary',
                          whiteSpace: 'nowrap',
                          textOverflow: 'ellipsis',
                          overflow: 'hidden',
                          maxWidth: 280,
                        }}>{contact.title}</Box>
                        <Box sx={{
                          fontSize: 13,
                          color: 'primary.main',
                          maxWidth: 280,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}>
                          <a href={`mailto:${contact.email}`} style={{ color: 'inherit', textDecoration: 'none' }}>{contact.email}</a>
                        </Box>
                      </Box>
                    }
                    onDelete={() => onContactChange('', '')}
                    deleteIcon={<CancelIcon />}
                    sx={{ mb: 1, maxWidth: 400, minHeight: 72, alignItems: 'center', fontSize: 15, pl: 1, pr: 1 }}
                  />
                );
              })()
            ) : (
              <FormControl fullWidth disabled={!companyId}>
                <InputLabel id="contact-select-label">Contact</InputLabel>
                <Select
                  labelId="contact-select-label"
                  id="contact-select"
                  value={contactId}
                  label="Contact"
                  onChange={(e) => {
                    const contact = contactList.find(c => c.id === e.target.value);
                    if (contact) {
                      onContactChange(contact.id, contact.name);
                    }
                  }}
                  sx={{ maxWidth: 400 }}
                >
                  <MenuItem value=""><em>Select contact...</em></MenuItem>
                  {contactList.map(contact => (
                    <MenuItem key={contact.id} value={contact.id}>
                      {contact.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
 
