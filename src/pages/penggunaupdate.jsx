import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Heading,
  Input,
  Text,
} from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { TampilPesan } from "./services";

const PenggunaUpdate = () => {
  const [nama, setNama] = useState("");
  const [jabatan, setJabatan] = useState("");
  const [posisi, setPosisi] = useState("");
  const navigate = useNavigate();

  const { id } = useParams();
  console.log(id);

  const selectSatuPengguna = async () => {
    const url = `http://localhost/api/satupenggunaread.php?id=${id}`;
     
    try{
        const response = await axios.get(url);
        setNama(response.data["DATA"][0]["namaKaryawan"]);
        setJabatan(response.data["DATA"][0]["jabatanKaryawan"]);
        setPosisi(response.data["DATA"][0]["posisiKaryawan"]);
    }catch (error) {
        console.log(error);
        }
    };


  useEffect(() => {
    selectSatuPengguna();
  }, []);

  const handleUpdate = async () => {
    const url =  "http://localhost/api/updatekaryawan.php";
        const body = {nama_karyawan:nama , jabatan_karyawan:jabatan , posisi_karyawan:posisi , id_karyawan:id};

        try{
            const response = await axios.post(url,body);
            if (response.data.STATUS === "BERHASIL") {
                navigate("/dashboard/pengguna");
            }else{
                navigate("/dashboard/pengguna/update");
            }
        }catch(error){
            console.log(error);
        }
   };

  return (
    <>
      <Box
        display="flex"
        flexDirection="column"
        width="100dvw"
        height="100dvh"
        justifyContent="center"
        alignItems="center"
      >
        <Card.Root width="50dvw" shadowColor="bg.emphasized" shadow="lg">
          <CardHeader>
            <CardTitle>
              <Text>Form Update Pengguna</Text>
            </CardTitle>
          </CardHeader>
          <CardBody gapY="10px">
            <Input onChange={(e) => {setNama(e.target.value)}} placeholder="Nama" type="text" value={nama} />
            <Input onChange={(e) => {setJabatan(e.target.value)}} placeholder="Jabatan" type="text" value={jabatan} />
            <Input onChange={(e) => {setPosisi(e.target.value)}} placeholder="Posisi" type="text" value={posisi} />
            <Button onClick={()=>{handleUpdate()}} backgroundColor="teal" color="white" borderRadius="10px">
              <Text>Update Pengguna</Text>
            </Button>
            <Button
              as={Link}
              to="/dashboard/pengguna"
              variant="outline"
              borderRadius="10px"
            >
              <Text>Kembali</Text>
            </Button>
          </CardBody>
        </Card.Root>
      </Box>
    </>
  );
};

export default PenggunaUpdate;
