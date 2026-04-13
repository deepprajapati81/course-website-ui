import { Box,Container, Typography ,Card,CardContent,Stack, Button} from "@mui/material"
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
const PricingCard = ({price,features,plan}:{price:number,features:any,plan:string}) => {
  return (
  <Container maxWidth="lg" sx={{bgcolor:"#FCFCFD",borderRadius:2,p:2}}>
            <Box sx={{bgcolor:"#FFF9F0",p:1,fontWeight:700}}>{plan}</Box>

            <Box >
                <Typography fontSize={{xs:"50px",md:"80px"}} component="span"sx={{fontWeight:700}}>$ {price}</Typography>/month
            </Box>
        <Card sx={{bgcolor:"white" ,padding: 0,
          '&:last-child': {
            paddingBottom: 0,
          },}}>
            <Box sx={{textAlign:"center",bgcolor:"white",border:0,boxShadow:"none",mt:2,fontWeight:500}}>Available Features</Box>

             <Stack spacing={1.5} sx={{p:2}}>
          {features.map((feature:any, index:number) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1.5,
                border: "1px solid #f0f0f0",
                borderRadius: 2,
              }}
            >
              {feature.available ? (
                <CheckIcon sx={{ color: "#FF9500", fontSize: 18 }} />
              ) : (
                <CloseIcon sx={{ color: "#ccc", fontSize: 18 }} />
              )}

              <Typography
                variant="body2"
                color={feature.available ? "text.primary" : "text.secondary"}
                textAlign="start"
              >
                {feature.text}
              </Typography>
            </Box>
          ))}
        </Stack>
        <Button variant="contained" sx={{bgcolor:"#FF9500",width:"100%",color:"white"}}>Get Started</Button>
        </Card>

  </Container>
  )
}

export default PricingCard