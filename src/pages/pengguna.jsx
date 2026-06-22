import {
  Box,
  Button,
  CloseButton,
  Dialog,
  Heading,
  Portal,
  Select,
  Table,
  Text,
  createListCollection,
} from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Pengguna = () => {
  const [user, setUser] = useState([]);

  const selectPengguna = async () => {
    const url = "http://localhost/api/readkaryawan.php";
    try {
      const response = await axios.get(url);
      console.log(response.data);
      setUser(response.data["DATA"]);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    selectPengguna();
  }, []);

  const handleHapus = async (id) => {
    const url = "http://localhost/api/deletekaryawan.php";
    const body = { id_karyawan: id };

    try {
      const response = await axios.post(url, body);

      if (response.data.STATUS === "BERHASIL") {
        await selectPengguna();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Heading size="xl" textAlign="center" padding="10px">
        Tabel Pengguna
      </Heading>

      <Box padding="10px">
        <Button as={Link} to="tambah" variant="solid" bgColor="teal">
          Tambah Pengguna
        </Button>
      </Box>
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>No</Table.ColumnHeader>
            <Table.ColumnHeader>Nama Karyawan</Table.ColumnHeader>
            <Table.ColumnHeader>Jabatan Karyawan</Table.ColumnHeader>
            <Table.ColumnHeader>Posisi Karyawan</Table.ColumnHeader>
            <Table.ColumnHeader>Aksi</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {user.map((item, index) => (
            <Table.Row key={item.idKaryawan}>
              <Table.Cell>{index + 1}</Table.Cell>
              <Table.Cell>{item.namaKaryawan}</Table.Cell>
              <Table.Cell>{item.jabatanKaryawan}</Table.Cell>
              <Table.Cell>{item.posisiKaryawan}</Table.Cell>
              <Table.Cell>
                <Button
                  as={Link}
                  to={`update/${item.idKaryawan}`}
                  margin="2px"
                  bgColor="blue.400"
                >
                  Ubah
                </Button>

                <Dialog.Root>
                  <Dialog.Trigger asChild>
                    <Button margin="2px" bgColor="red.400">
                      Hapus
                    </Button>
                  </Dialog.Trigger>
                  <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                      <Dialog.Content>
                        <Dialog.Header>
                          <Dialog.Title>Konfirmasi Hapus</Dialog.Title>
                        </Dialog.Header>
                        <Dialog.Body>
                          <Text>
                            Apakah Anda yakin hapus data {item.namaKaryawan} ?
                          </Text>
                        </Dialog.Body>
                        <Dialog.Footer>
                          <Dialog.ActionTrigger asChild>
                            <Button variant="outline">Batal</Button>
                          </Dialog.ActionTrigger>
                          <Button 
                            bgColor="red.500"
                            onClick={() => {
                              handleHapus(item.idKaryawan);
                            }}
                            >Hapus</Button>
                        </Dialog.Footer>
                      </Dialog.Content>
                    </Dialog.Positioner>
                  </Portal>
                </Dialog.Root>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </>
  );
};

export default Pengguna;
